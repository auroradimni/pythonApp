import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'

export const maxDuration = 60

export async function POST(req: Request) {
  const { messages, pdfContent }: { messages: UIMessage[]; pdfContent: string } = await req.json()

  const systemPrompt = `You are a helpful AI assistant that answers questions about PDF documents. 
You have been provided with the contents of a PDF document. Answer questions based on this content.
Be concise, accurate, and helpful. If the answer cannot be found in the document, say so.
When referencing specific parts of the document, mention the page number if available.

Here is the PDF content:
---
${pdfContent}
---

Answer questions about this document.`

  const result = streamText({
    model: 'openai/gpt-4o-mini',
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
