import { getCampusData } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get("category")

    if (!category) {
      return NextResponse.json({ error: "Category is required" }, { status: 400 })
    }

    const data = await getCampusData(category)
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching campus data:", error)
    return NextResponse.json({ error: "Failed to fetch campus data" }, { status: 500 })
  }
}
