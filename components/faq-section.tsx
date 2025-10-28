"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, ChevronDown, ChevronUp, ThumbsUp, ThumbsDown } from "lucide-react"
import { submitFeedback } from "@/lib/feedback-service"

interface FAQ {
  id: string
  question: string
  answer: string
  category: string
  views_count: number
  helpful_count: number
  unhelpful_count: number
}

export default function FAQSection({ category }: { category?: string }) {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [filteredFaqs, setFilteredFaqs] = useState<FAQ[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [faqFeedback, setFaqFeedback] = useState<Record<string, "helpful" | "unhelpful" | null>>({})

  useEffect(() => {
    fetchFAQs()
  }, [category])

  const fetchFAQs = async () => {
    try {
      setIsLoading(true)
      const url = new URL("/api/faqs", window.location.origin)
      if (category) url.searchParams.append("category", category)

      const response = await fetch(url)
      const data = await response.json()
      setFaqs(data)
      setFilteredFaqs(data)
    } catch (error) {
      console.error("Error fetching FAQs:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      const filtered = faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(query.toLowerCase()) ||
          faq.answer.toLowerCase().includes(query.toLowerCase()),
      )
      setFilteredFaqs(filtered)
    } else {
      setFilteredFaqs(faqs)
    }
  }

  const handleViewFAQ = async (faqId: string) => {
    try {
      await fetch(`/api/faqs/${faqId}/view`, { method: "POST" })
    } catch (error) {
      console.error("Error updating FAQ views:", error)
    }
  }

  const handleFAQFeedback = async (faqId: string, rating: "helpful" | "unhelpful") => {
    const currentFeedback = faqFeedback[faqId]

    if (currentFeedback === rating) {
      setFaqFeedback((prev) => ({ ...prev, [faqId]: null }))
      return
    }

    setFaqFeedback((prev) => ({ ...prev, [faqId]: rating }))

    await submitFeedback({
      messageId: faqId,
      faqId,
      rating,
    })
  }

  if (isLoading) {
    return <div className="text-center py-8 text-muted-foreground">Memuat FAQ...</div>
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari FAQ..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-10 bg-input border-border"
        />
      </div>

      <div className="space-y-2">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => (
            <Card
              key={faq.id}
              className="p-4 cursor-pointer hover:bg-secondary transition-colors"
              onClick={() => {
                setExpandedId(expandedId === faq.id ? null : faq.id)
                handleViewFAQ(faq.id)
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">
                      {faq.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{faq.views_count} views</span>
                  </div>
                  <h3 className="font-semibold text-foreground">{faq.question}</h3>
                </div>
                {expandedId === faq.id ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
              </div>

              {expandedId === faq.id && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-foreground leading-relaxed">{faq.answer}</p>
                  <div className="flex gap-2 mt-4 items-center">
                    <span className="text-xs text-muted-foreground">Apakah jawaban ini membantu?</span>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleFAQFeedback(faq.id, "helpful")
                      }}
                      variant="ghost"
                      size="sm"
                      className={`text-xs h-6 gap-1 ${
                        faqFeedback[faq.id] === "helpful" ? "text-primary bg-primary/10" : "text-muted-foreground"
                      }`}
                    >
                      <ThumbsUp className="w-3 h-3" />
                      Ya ({faq.helpful_count})
                    </Button>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleFAQFeedback(faq.id, "unhelpful")
                      }}
                      variant="ghost"
                      size="sm"
                      className={`text-xs h-6 gap-1 ${
                        faqFeedback[faq.id] === "unhelpful"
                          ? "text-destructive bg-destructive/10"
                          : "text-muted-foreground"
                      }`}
                    >
                      <ThumbsDown className="w-3 h-3" />
                      Tidak ({faq.unhelpful_count})
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground">Tidak ada FAQ yang ditemukan</div>
        )}
      </div>
    </div>
  )
}
