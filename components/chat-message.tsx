"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ThumbsUp, ThumbsDown, ExternalLink, MessageSquare } from "lucide-react"
import { useState } from "react"
import { submitFeedback, getFeedbackMessage } from "@/lib/feedback-service"

interface RelatedData {
  id: string
  title: string
  content: string
}

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  category?: string
  timestamp: Date
  relatedData?: RelatedData[]
}

export default function ChatMessage({ message }: { message: Message }) {
  const [feedback, setFeedback] = useState<"helpful" | "unhelpful" | null>(null)
  const [showComment, setShowComment] = useState(false)
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState("")

  const isUser = message.role === "user"

  const handleFeedback = async (rating: "helpful" | "unhelpful") => {
    if (feedback === rating) {
      setFeedback(null)
      setShowComment(false)
      setComment("")
      setFeedbackMessage("")
      return
    }

    setFeedback(rating)
    setShowComment(true)

    setIsSubmitting(true)
    const success = await submitFeedback({
      messageId: message.id,
      rating,
      comment: comment || undefined,
    })

    if (success) {
      setFeedbackMessage(getFeedbackMessage(rating))
      setTimeout(() => {
        setFeedbackMessage("")
      }, 3000)
    }
    setIsSubmitting(false)
  }

  const handleSubmitComment = async () => {
    if (!feedback || !comment.trim()) return

    setIsSubmitting(true)
    const success = await submitFeedback({
      messageId: message.id,
      rating: feedback,
      comment,
    })

    if (success) {
      setFeedbackMessage(getFeedbackMessage(feedback))
      setShowComment(false)
      setComment("")
      setTimeout(() => {
        setFeedbackMessage("")
      }, 3000)
    }
    setIsSubmitting(false)
  }

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`flex flex-col gap-2 max-w-2xl ${isUser ? "items-end" : "items-start"}`}>
        <Card className={`p-4 ${isUser ? "bg-primary text-primary-foreground" : "bg-secondary text-card-foreground"}`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </Card>

        {!isUser && message.relatedData && message.relatedData.length > 0 && (
          <div className="space-y-2 w-full max-w-md">
            {message.relatedData.map((data) => (
              <Card key={data.id} className="p-3 bg-muted hover:bg-secondary transition-colors cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h4 className="text-xs font-semibold text-foreground">{data.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{data.content}</p>
                  </div>
                  <ExternalLink className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-1" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {!isUser && (
          <div className="space-y-2 w-full max-w-md">
            <div className="flex gap-2 items-center px-2">
              {message.category && (
                <Badge variant="outline" className="text-xs">
                  {message.category}
                </Badge>
              )}
              <div className="flex gap-1 ml-auto">
                <Button
                  onClick={() => handleFeedback("helpful")}
                  disabled={isSubmitting}
                  variant="ghost"
                  size="sm"
                  className={`p-1 h-auto ${
                    feedback === "helpful" ? "text-primary bg-primary/10" : "text-muted-foreground"
                  }`}
                  title="Jawaban ini membantu"
                >
                  <ThumbsUp className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => handleFeedback("unhelpful")}
                  disabled={isSubmitting}
                  variant="ghost"
                  size="sm"
                  className={`p-1 h-auto ${
                    feedback === "unhelpful" ? "text-destructive bg-destructive/10" : "text-muted-foreground"
                  }`}
                  title="Jawaban ini tidak membantu"
                >
                  <ThumbsDown className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {feedback && showComment && (
              <Card className="p-3 bg-muted space-y-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-muted-foreground" />
                  <label className="text-xs font-semibold text-foreground">Tambahkan komentar (opsional)</label>
                </div>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Bagikan pengalaman Anda..."
                  className="w-full text-xs p-2 rounded bg-background text-foreground border border-border resize-none"
                  rows={2}
                  disabled={isSubmitting}
                />
                <div className="flex gap-2 justify-end">
                  <Button
                    onClick={() => {
                      setShowComment(false)
                      setComment("")
                    }}
                    disabled={isSubmitting}
                    variant="outline"
                    size="sm"
                    className="text-xs h-7"
                  >
                    Batal
                  </Button>
                  <Button
                    onClick={handleSubmitComment}
                    disabled={isSubmitting || !comment.trim()}
                    size="sm"
                    className="text-xs h-7 bg-primary hover:bg-primary/90"
                  >
                    Kirim
                  </Button>
                </div>
              </Card>
            )}

            {feedbackMessage && (
              <Card className="p-2 bg-primary/10 border border-primary/20">
                <p className="text-xs text-primary font-medium">{feedbackMessage}</p>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
