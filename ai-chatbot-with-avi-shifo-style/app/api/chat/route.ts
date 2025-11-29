import { consumeStream, convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const prompt = convertToModelMessages(messages)

  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: `Ты — дружелюбный AI-ассистент AVIBANK. Ты помогаешь пользователям отвечать на их вопросы. 
Отвечай кратко, по делу и на том языке, на котором задан вопрос.
Будь вежливым и профессиональным.`,
    prompt,
    maxOutputTokens: 1000,
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    onFinish: async ({ isAborted }) => {
      if (isAborted) {
        console.log("Aborted")
      }
    },
    consumeSseStream: consumeStream,
  })
}
