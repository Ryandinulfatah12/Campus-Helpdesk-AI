interface FeedbackData {
  messageId: string
  faqId?: string
  rating: "helpful" | "unhelpful"
  comment?: string
}

export async function submitFeedback(feedback: FeedbackData): Promise<boolean> {
  try {
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(feedback),
    })

    if (!response.ok) {
      throw new Error("Failed to submit feedback")
    }

    return true
  } catch (error) {
    console.error("Error submitting feedback:", error)
    return false
  }
}

export function getFeedbackMessage(rating: "helpful" | "unhelpful"): string {
  if (rating === "helpful") {
    return "Terima kasih! Kami senang jawaban ini membantu Anda."
  }
  return "Terima kasih atas masukan Anda. Kami akan terus meningkatkan kualitas jawaban."
}
