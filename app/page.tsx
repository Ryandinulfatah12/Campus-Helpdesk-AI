"use client"
import ChatInterface from "@/components/chat-interface"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <div className="flex h-screen bg-background">
      <ChatInterface />
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
    </div>
  )
}
