import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { checkAndUpdateAccess } from '@/lib/access-control'

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = await createServerSupabaseClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Check access (increments weekly count for free users)
  const access = await checkAndUpdateAccess(user.id)

  if (!access.allowed) {
    return NextResponse.json(
      {
        error: 'weekly_limit',
        resetDate: (access as { allowed: false; reason: string; resetDate: string }).resetDate,
      },
      { status: 403 }
    )
  }

  const { data: story, error } = await supabase
    .from('stories')
    .select('*')
    .eq('id', params.id)
    .single()

  if (error || !story) {
    return NextResponse.json({ error: 'Story not found' }, { status: 404 })
  }

  // Personalized stories only readable by owner
  if (story.is_personalized && story.user_id !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  return NextResponse.json({ story })
}
