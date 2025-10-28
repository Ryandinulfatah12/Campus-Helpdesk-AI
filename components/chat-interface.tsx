"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Plus, Menu, X, HelpCircle } from "lucide-react"
import ChatMessage from "./chat-message"
import CategorySuggestions from "./category-suggestions"
import ChatHistory from "./chat-history"
import { sendMessage } from "@/lib/ai-service"
import Link from "next/link"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  category?: string
  timestamp: Date
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await sendMessage(
        input,
        messages.map((m) => ({ role: m.role, content: m.content })),
      )

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.content,
        category: response.category,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error sending message:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Maaf, terjadi kesalahan saat memproses pertanyaan Anda. Silakan coba lagi.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleCategorySelect = (category: string) => {
    const categoryMessage = `Saya ingin menanyakan tentang ${category}`
    setInput(categoryMessage)
  }

  const handleNewChat = () => {
    setMessages([])
    setInput("")
  }

  return (
    <div className="flex w-full h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } transition-all duration-300 border-r border-border bg-card flex flex-col`}
      >
        <div className="p-4 border-b border-border space-y-2">
          <Button onClick={handleNewChat} className="w-full gap-2 bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4" />
            Percakapan Baru
          </Button>
          <Link href="/faq" className="block">
            <Button variant="outline" className="w-full gap-2 border-border bg-transparent">
              <HelpCircle className="w-4 h-4" />
              Pusat Bantuan
            </Button>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto">
          <ChatHistory />
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-card p-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <h1 className="text-xl font-semibold text-foreground">Campus Helpdesk</h1>
          <div className="w-9" />
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-foreground">Selamat Datang di Campus Helpdesk</h2>
                <p className="text-muted-foreground text-lg">Tanyakan apa saja tentang kampus Anda</p>
              </div>
              <CategorySuggestions onSelectCategory={handleCategorySelect} />
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <Card className="bg-secondary p-4 max-w-md">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100" />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200" />
                    </div>
                  </Card>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-border bg-card p-4">
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ketik pertanyaan Anda di sini..."
              disabled={isLoading}
              className="flex-1 bg-input border-border"
            />
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">
            Campus Helpdesk dapat membantu dengan pertanyaan akademik, administrasi, fasilitas, dan IT.
          </p>
        </div>
      </div>
    </div>
  )
}
