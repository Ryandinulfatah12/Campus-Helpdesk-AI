"use client"
import { Button } from "@/components/ui/button"
import { BookOpen, FileText, Wrench, Cpu, HelpCircle } from "lucide-react"

const categories = [
  { name: "Akademik", icon: BookOpen, description: "Jadwal, nilai, KRS" },
  { name: "Administrasi", icon: FileText, description: "Dokumen, pendaftaran" },
  { name: "Fasilitas", icon: Wrench, description: "Ruang, peralatan" },
  { name: "IT", icon: Cpu, description: "Sistem, akses" },
  { name: "Lainnya", icon: HelpCircle, description: "Pertanyaan umum" },
]

export default function CategorySuggestions({
  onSelectCategory,
}: {
  onSelectCategory: (category: string) => void
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 w-full max-w-4xl">
      {categories.map((category) => {
        const Icon = category.icon
        return (
          <Button
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
            variant="outline"
            className="h-auto flex flex-col gap-2 p-4 border-border hover:bg-secondary"
          >
            <Icon className="w-6 h-6 text-primary" />
            <span className="font-semibold text-sm">{category.name}</span>
            <span className="text-xs text-muted-foreground">{category.description}</span>
          </Button>
        )
      })}
    </div>
  )
}
