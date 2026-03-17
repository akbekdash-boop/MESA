import { NextRequest, NextResponse } from 'next/server'
import { runNightlyGeneration } from '@/lib/story-generator'

export const maxDuration = 300

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 })
  }

  const summary = await runNightlyGeneration()
  return NextResponse.json(summary)
}
