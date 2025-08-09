import { type NextRequest, NextResponse } from "next/server"

const CAIRO_CODER_API_URL = "https://api.cairo-coder.com/v1/chat/completions"

export async function POST(request: NextRequest) {
  try {
    const { message, apiKey } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 400 })
    }

    const response = await fetch(CAIRO_CODER_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
      }),
    })

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`)
    }

    const data = await response.json()

    // Extract the content from the API response
    const content = data.choices?.[0]?.message?.content || "No response generated"

    return NextResponse.json({
      content,
      usage: data.usage,
    })
  } catch (error) {
    console.error("Error calling Cairo Coder API:", error)
    return NextResponse.json({ error: "Failed to generate Cairo code" }, { status: 500 })
  }
}
