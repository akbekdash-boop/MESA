import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

/** Browser client — use in Client Components */
export function createBrowserSupabaseClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}

export type Profile = {
  id: string
  email: string
  name: string
  tier: 'free' | 'premium'
  weekly_story_count: number
  week_reset_at: string
  created_at: string
}

export type StoryPage = {
  page_number: number
  text_ar: string
  text_en: string
  image_url: string
  image_prompt: string
}

export type Story = {
  id: string
  user_id: string | null
  title_ar: string
  title_en: string
  theme: string
  child_name: string | null
  child_age: number | null
  pages: StoryPage[]
  is_personalized: boolean
  is_public: boolean
  generated_date: string
  created_at: string
}

export type SavedStory = {
  id: string
  user_id: string
  story_id: string
  saved_at: string
  stories?: Story
}
