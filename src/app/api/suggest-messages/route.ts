

import { openai } from '@ai-sdk/openai'
import { streamText } from 'ai'
import { NextResponse } from 'next/server'
import OpenAI from 'openai'

console.log(" ===> ", process.env.OPEN_API_KEY);

const openAi = new OpenAI({
  apiKey: process.env.OPEN_API_KEY
})

export const runtime = 'edge'

export async function POST(request: Request) {
  try {

    // const { username, content } = await request.json()

    const prompt =
      "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform like Qooh.me. Avoid personal or sensitive topics and focus on universal themes that encourage friendly interaction."

    const result = await streamText({
      model: openai('gpt-4o-mini'),
      prompt,
    })

    console.log(" result is new --> ", result.toTextStreamResponse);
    

    return result.toTextStreamResponse()
  } catch (error) {
    console.error('Error generating questions:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to generate questions' },
      { status: 500 }
    )
  }
}
