import { updateFAQViews } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    await updateFAQViews(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating FAQ views:", error)
    return NextResponse.json({ error: "Failed to update views" }, { status: 500 })
  }
}
