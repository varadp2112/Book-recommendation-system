import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: Request) {
  try {
    const { userInput, books } = await request.json()

    const { text } = await generateText({
      model: openai("gpt-4o"),
      prompt: `
        Analyze the following user input for book preferences and recommend the most suitable books from the provided dataset.
        
        User Input: "${userInput}"
        
        Available Books: ${JSON.stringify(books)}
        
        Please analyze:
        1. Genre preferences based on keywords
        2. Mood and tone preferences
        3. Thematic interests
        4. Reading complexity level
        
        Return a JSON response with:
        - recommended_books: array of book IDs ranked by relevance
        - analysis: object with detected preferences
        - confidence_score: number between 0-1
        
        Focus on semantic understanding and context, not just keyword matching.
      `,
    })

    return Response.json({ analysis: text })
  } catch (error) {
    return Response.json({ error: "Analysis failed" }, { status: 500 })
  }
}
