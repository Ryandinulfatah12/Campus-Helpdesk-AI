import { getFAQs, searchFAQs } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get("category")
    const query = searchParams.get("q")

    let faqs

    if (query) {
      faqs = await searchFAQs(query)
    } else if (category) {
      faqs = await getFAQs(category)
    } else {
      faqs = await getFAQs()
    }

    return NextResponse.json(faqs)
  } catch (error) {
    console.error("Error fetching FAQs:", error)
    return NextResponse.json({ error: "Failed to fetch FAQs" }, { status: 500 })
  }
}
