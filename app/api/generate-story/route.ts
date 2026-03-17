import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient, createServiceSupabaseClient } from '@/lib/supabase-server'
import { generateStory } from '@/lib/claude'
import { generateAndUploadImage } from '@/lib/replicate'
import type { Theme } from '@/lib/themes'

export const maxDuration = 300 // 5 min for Vercel

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  // Check tier
  const { data: profile } = await supabase
    .from('profiles')
    .select('tier')
    .eq('id', user.id)
    .single()

  if (profile?.tier !== 'premium') {
    return NextResponse.json({ error: 'premium_required' }, { status: 403 })
  }

  const body = await request.json()
  const { childName, age, theme } = body as { childName?: string; age: number; theme: Theme }

  if (!age || !theme) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // Generate story text via Claude
  const generated = await generateStory(theme, age, childName || undefined)

  // Reserve a story ID early so we can use it for image paths
  const service = createServiceSupabaseClient()
  const storyId = crypto.randomUUID()

  // Generate images for each page
  const pagesWithImages = await Promise.all(
    generated.pages.map(async (page) => {
      const imageUrl = await generateAndUploadImage(
        page.image_prompt,
        storyId,
        page.page_number,
        theme
      )
      return { ...page, image_url: imageUrl }
    })
  )

  // Save to DB
  const { error: insertError } = await service.from('stories').insert({
    id: storyId,
    user_id: user.id,
    title_ar: generated.title_ar,
    title_en: generated.title_en,
    theme,
    child_name: childName || null,
    child_age: age,
    pages: pagesWithImages,
    is_personalized: true,
    is_public: false,
    generated_date: new Date().toISOString().split('T')[0],
  })

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 })
  }

  return NextResponse.json({ storyId })
}
