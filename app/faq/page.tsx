"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import FAQSection from "@/components/faq-section"
import { ThemeToggle } from "@/components/theme-toggle"
import { BookOpen, FileText, Wrench, Cpu, HelpCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

const categories = [
  { name: "Akademik", icon: BookOpen },
  { name: "Administrasi", icon: FileText },
  { name: "Fasilitas", icon: Wrench },
  { name: "IT", icon: Cpu },
  { name: "Lainnya", icon: HelpCircle },
]

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Pusat Bantuan</h1>
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {!selectedCategory ? (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-foreground">Temukan Jawaban Anda</h2>
              <p className="text-muted-foreground text-lg">Jelajahi FAQ berdasarkan kategori atau gunakan pencarian</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <Button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    variant="outline"
                    className="h-auto flex flex-col gap-3 p-6 border-border hover:bg-secondary"
                  >
                    <Icon className="w-8 h-8 text-primary" />
                    <span className="font-semibold">{category.name}</span>
                  </Button>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Button onClick={() => setSelectedCategory(null)} variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">FAQ - {selectedCategory}</h2>
              <FAQSection category={selectedCategory} />
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
