import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(req: Request) {
  const { messages } = await req.json()

  // Get the last message from the user
  const lastMessage = messages[messages.length - 1]

  // Create a system prompt for the HR pre-screening assistant
  const systemPrompt = `
    You are an AI assistant that helps with candidate pre-screening for job interviews.
    You should ask relevant questions about the candidate's experience, skills, and qualifications.
    Be professional, friendly, and thorough in your assessment.
    Focus on technical skills, soft skills, and cultural fit.
    Ask follow-up questions based on the candidate's responses.
  `

  // Generate a response
  const { text } = await generateText({
    model: openai("gpt-4o"),
    system: systemPrompt,
    prompt: lastMessage.content,
  })

  return new Response(JSON.stringify({ role: "assistant", content: text }))
}
