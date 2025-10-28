interface CampusDataItem {
  id: string
  title: string
  content: string
  metadata?: Record<string, unknown>
}

export async function getCampusDataByCategory(category: string): Promise<CampusDataItem[]> {
  try {
    const response = await fetch(`/api/campus-data?category=${encodeURIComponent(category)}`)

    if (!response.ok) {
      throw new Error("Failed to fetch campus data")
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching campus data:", error)
    return []
  }
}

export function enrichResponseWithCampusData(
  aiResponse: string,
  campusData: CampusDataItem[],
): { enrichedResponse: string; relatedData: CampusDataItem[] } {
  const relatedData = campusData.slice(0, 2)

  let enrichedResponse = aiResponse

  if (relatedData.length > 0) {
    enrichedResponse += "\n\n**Informasi Terkait:**\n"
    relatedData.forEach((item) => {
      enrichedResponse += `- ${item.title}: ${item.content.substring(0, 100)}...\n`
    })
  }

  return { enrichedResponse, relatedData }
}
