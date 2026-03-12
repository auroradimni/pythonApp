const BACKEND_URL = process.env.BACKEND_URL ?? 'http://127.0.0.1:8000'

export async function POST(req: Request) {
  const { pdf_base64 } = await req.json()

  if (!pdf_base64) {
    return Response.json({ error: 'Missing pdf_base64' }, { status: 400 })
  }

  const response = await fetch(`${BACKEND_URL}/extract`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pdf_base64 }),
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('Backend extract error:', error)
    return Response.json({ error: 'Failed to extract PDF content' }, { status: response.status })
  }

  const data = await response.json()
  return Response.json(data)
}
