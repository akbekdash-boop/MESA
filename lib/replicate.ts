import Replicate from 'replicate'
import { createServiceSupabaseClient } from './supabase-server'
import { FALLBACK_IMAGES, type Theme } from './themes'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN!,
})

const STYLE_PREFIX =
  "Children's book illustration, soft watercolor style, warm golden and indigo tones, dreamy bedtime atmosphere, Middle Eastern aesthetic, no text, no letters, "

export async function generateAndUploadImage(
  imagePrompt: string,
  storyId: string,
  pageNumber: number,
  theme: Theme
): Promise<string> {
  try {
    const fullPrompt = STYLE_PREFIX + imagePrompt

    const output = await replicate.run('black-forest-labs/flux-schnell', {
      input: {
        prompt: fullPrompt,
        num_inference_steps: 4,
        aspect_ratio: '4:3',
        output_format: 'webp',
        output_quality: 80,
      },
    })

    // output is a URL string or array
    const rawOutput = output as unknown
    const imageUrl = Array.isArray(rawOutput) ? String(rawOutput[0]) : String(rawOutput)

    // Download the image
    const response = await fetch(imageUrl)
    if (!response.ok) throw new Error(`Failed to fetch image: ${response.status}`)
    const buffer = await response.arrayBuffer()

    // Upload to Supabase Storage
    const supabase = createServiceSupabaseClient()
    const path = `stories/${storyId}/page-${pageNumber}.webp`

    const { error: uploadError } = await supabase.storage
      .from('story-images')
      .upload(path, buffer, {
        contentType: 'image/webp',
        upsert: true,
      })

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from('story-images').getPublicUrl(path)
    return data.publicUrl
  } catch (err) {
    console.error(`Image generation failed for story ${storyId} page ${pageNumber}:`, err)
    return FALLBACK_IMAGES[theme] ?? FALLBACK_IMAGES.adventure
  }
}
