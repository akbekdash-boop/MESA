import { createServiceSupabaseClient } from './supabase-server'
import { generateStory } from './claude'
import { generateAndUploadImage } from './replicate'
import type { Theme } from './themes'

const THEMES: Theme[] = ['adventure', 'kindness', 'islamic', 'animals']
const AGE_RANGES = [[3, 4], [5, 6], [7, 8]] as const

function randomAgeInRange(range: readonly [number, number]): number {
  return range[0] + Math.floor(Math.random() * (range[1] - range[0] + 1))
}

async function generateOneStory(
  theme: Theme,
  ageRange: readonly [number, number]
): Promise<{ success: boolean; storyId?: string; theme: Theme; error?: string }> {
  const service = createServiceSupabaseClient()
  const age = randomAgeInRange(ageRange)
  const storyId = crypto.randomUUID()

  try {
    const generated = await generateStory(theme, age)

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

    const { error: insertError } = await service.from('stories').insert({
      id: storyId,
      user_id: null,
      title_ar: generated.title_ar,
      title_en: generated.title_en,
      theme,
      child_name: null,
      child_age: age,
      pages: pagesWithImages,
      is_personalized: false,
      is_public: true,
      generated_date: new Date().toISOString().split('T')[0],
    })

    if (insertError) throw insertError

    return { success: true, storyId, theme }
  } catch (err) {
    console.error(`Failed to generate story [theme=${theme}, age=${age}]:`, err)
    return { success: false, storyId, theme, error: String(err) }
  }
}

export async function runNightlyGeneration() {
  const service = createServiceSupabaseClient()

  // Archive stories older than 7 days
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

  await service
    .from('stories')
    .update({ is_public: false })
    .lt('generated_date', sevenDaysAgo.toISOString().split('T')[0])
    .eq('is_public', true)
    .is('user_id', null)

  // Generate 12 stories: 3 per theme × 4 themes
  const tasks: Array<{ theme: Theme; ageRange: readonly [number, number] }> = []
  for (const theme of THEMES) {
    for (const ageRange of AGE_RANGES) {
      tasks.push({ theme, ageRange })
    }
  }

  const results = []
  for (const task of tasks) {
    const result = await generateOneStory(task.theme, task.ageRange)
    results.push(result)
    await new Promise((r) => setTimeout(r, 500))
  }

  const succeeded = results.filter((r) => r.success).length
  const failed = results.filter((r) => !r.success).length

  return { succeeded, failed, results }
}
