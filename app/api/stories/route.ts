import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export async function GET(request: NextRequest) {
  const supabase = await createServerSupabaseClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const theme = searchParams.get('theme')
  const page = parseInt(searchParams.get('page') ?? '1', 10)
  const limit = parseInt(searchParams.get('limit') ?? '12', 10)
  const offset = (page - 1) * limit

  // 7-day window
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

  let query = supabase
    .from('stories')
    .select('id, title_ar, title_en, theme, child_age, pages, generated_date, is_personalized, created_at', { count: 'exact' })
    .eq('is_public', true)
    .gte('generated_date', sevenDaysAgo.toISOString().split('T')[0])
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (theme && theme !== 'all') {
    query = query.eq('theme', theme)
  }

  const { data: stories, error, count } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // Get user's weekly count
  const { data: profile } = await supabase
    .from('profiles')
    .select('weekly_story_count, tier')
    .eq('id', user.id)
    .single()

  const response = NextResponse.json({
    stories: stories ?? [],
    total: count ?? 0,
    page,
    limit,
  })

  response.headers.set('X-Weekly-Count', String(profile?.weekly_story_count ?? 0))
  response.headers.set('X-User-Tier', profile?.tier ?? 'free')

  return response
}
