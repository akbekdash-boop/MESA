import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export type GeneratedStory = {
  title_ar: string
  title_en: string
  pages: Array<{
    page_number: number
    text_ar: string
    text_en: string
    image_prompt: string
  }>
}

function buildPrompt(theme: string, age: number, childName?: string): string {
  return `Write a bedtime story for a child${childName ? ` named ${childName}` : ''} who is ${age} years old. Theme: ${theme}

Requirements:
* Exactly 6 pages
* Each page: 2–3 short, flowing sentences in Arabic
* Warm, soothing bedtime tone — the story should make a child feel safe and sleepy
* Age-appropriate vocabulary for age ${age}
* If theme is 'islamic': weave in gentle values like gratitude, kindness, trust in Allah — no religious rulings or complex theology
* The story should end with the child character settling down to sleep peacefully
* For each page, write a vivid illustration prompt in English describing the scene

Return ONLY valid JSON, no markdown, no explanation:
{
  "title_ar": "Arabic title",
  "title_en": "English title",
  "pages": [
    {
      "page_number": 1,
      "text_ar": "Arabic story text for this page",
      "text_en": "English translation of this page",
      "image_prompt": "Detailed scene description for illustration"
    }
  ]
}`
}

export async function generateStory(
  theme: string,
  age: number,
  childName?: string
): Promise<GeneratedStory> {
  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2000,
    system:
      "You are a children's story writer specializing in warm, imaginative Arabic bedtime stories. You write in clear, simple Modern Standard Arabic (فصحى مبسطة) that is beautiful but accessible to parents reading aloud.",
    messages: [
      {
        role: 'user',
        content: buildPrompt(theme, age, childName),
      },
    ],
  })

  const rawText = message.content[0].type === 'text' ? message.content[0].text : ''

  // Strip accidental markdown fences
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()

  const parsed: GeneratedStory = JSON.parse(cleaned)

  if (!parsed.pages || parsed.pages.length !== 6) {
    throw new Error(`Expected 6 pages, got ${parsed.pages?.length ?? 0}`)
  }

  return parsed
}
