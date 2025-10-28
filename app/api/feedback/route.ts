import { saveFeedback, updateFAQHelpful } from "@/lib/db";
import { type NextRequest, NextResponse } from "next/server";

interface FeedbackRequest {
  messageId: string;
  faqId?: string;
  rating: "helpful" | "unhelpful";
  comment?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: FeedbackRequest = await request.json();
    const { messageId, faqId, rating, comment } = body;

    if (!messageId || !rating) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Save feedback for message
    await saveFeedback(messageId, rating, comment);

    // Update FAQ helpful count if faqId is provided
    if (faqId) {
      await updateFAQHelpful(faqId, rating === "helpful");
    }

    return NextResponse.json({
      success: true,
      message: "Feedback saved successfully",
    });
  } catch (error) {
    console.error("Error saving feedback:", error);
    return NextResponse.json(
      { error: "Failed to save feedback" },
      { status: 500 }
    );
  }
}
