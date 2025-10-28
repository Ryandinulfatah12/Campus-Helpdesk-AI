import { getCampusDataByCategory, enrichResponseWithCampusData } from "./campus-data-service"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

interface ChatResponse {
  content: string
  category: string
  timestamp: string
  relatedData?: Array<{ id: string; title: string; content: string }>
}

export async function sendMessage(message: string, conversationHistory: ChatMessage[] = []): Promise<ChatResponse> {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        conversationHistory,
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to send message")
    }

    const data = await response.json()

    const campusData = await getCampusDataByCategory(data.category)
    const { enrichedResponse, relatedData } = enrichResponseWithCampusData(data.content, campusData)

    return {
      content: enrichedResponse,
      category: data.category,
      timestamp: data.timestamp,
      relatedData: relatedData.map((item) => ({
        id: item.id,
        title: item.title,
        content: item.content,
      })),
    }
  } catch (error) {
    console.error("Error sending message:", error)
    throw error
  }
}

export function categorizeQuestion(question: string): string {
  const CATEGORY_KEYWORDS: Record<string, string[]> = {
    Akademik: ["krs", "nilai", "jadwal", "kuliah", "semester", "mata kuliah", "dosen", "ujian", "tugas"],
    Administrasi: ["pendaftaran", "dokumen", "surat", "berkas", "administrasi", "biaya", "pembayaran", "beasiswa"],
    Fasilitas: ["ruang", "lab", "perpustakaan", "kantin", "toilet", "parkir", "fasilitas", "peralatan"],
    IT: ["sistem", "akses", "password", "email", "wifi", "komputer", "aplikasi", "login", "akun"],
  }

  const lowerQuestion = question.toLowerCase()

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((keyword) => lowerQuestion.includes(keyword))) {
      return category
    }
  }

  return "Lainnya"
}
