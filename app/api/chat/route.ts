import { generateText } from "ai";
import { type NextRequest, NextResponse } from "next/server";

interface ChatRequest {
  message: string;
  conversationHistory?: Array<{ role: string; content: string }>;
}

const CATEGORIES = ["Akademik", "Administrasi", "Fasilitas", "IT", "Lainnya"];

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  Akademik: [
    "krs",
    "nilai",
    "jadwal",
    "kuliah",
    "semester",
    "mata kuliah",
    "dosen",
    "ujian",
    "tugas",
  ],
  Administrasi: [
    "pendaftaran",
    "dokumen",
    "surat",
    "berkas",
    "administrasi",
    "biaya",
    "pembayaran",
    "beasiswa",
  ],
  Fasilitas: [
    "ruang",
    "lab",
    "perpustakaan",
    "kantin",
    "toilet",
    "parkir",
    "fasilitas",
    "peralatan",
  ],
  IT: [
    "sistem",
    "akses",
    "password",
    "email",
    "wifi",
    "komputer",
    "aplikasi",
    "login",
    "akun",
  ],
};

function categorizeQuestion(question: string): string {
  const lowerQuestion = question.toLowerCase();

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((keyword) => lowerQuestion.includes(keyword))) {
      return category;
    }
  }

  return "Lainnya";
}

async function generateResponse(
  message: string,
  category: string
): Promise<string> {
  const systemPrompt = `Anda adalah asisten helpdesk kampus yang ramah dan profesional. 
Anda membantu mahasiswa dan staf kampus dengan pertanyaan tentang ${category}.
Berikan jawaban yang jelas, singkat, dan berguna dalam Bahasa Indonesia.
Jika Anda tidak tahu jawabannya, sarankan untuk menghubungi kantor terkait.`;

  try {
    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      system: systemPrompt,
      prompt: message,
      temperature: 0.7,
      maxTokens: 500,
    });

    return text;
  } catch (error) {
    console.error("Error generating response:", error);
    return "Maaf, terjadi kesalahan saat memproses pertanyaan Anda. Silakan coba lagi.";
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();
    const { message, conversationHistory = [] } = body;

    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Categorize the question
    const category = categorizeQuestion(message);

    // Generate response using AI
    const response = await generateResponse(message, category);

    return NextResponse.json({
      content: response,
      category,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
