'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import NavBar from '@/components/NavBar'
import StarField from '@/components/StarField'
import StoryCard from '@/components/StoryCard'
import type { Story } from '@/lib/supabase'
import { createBrowserSupabaseClient } from '@/lib/supabase'

type SavedEntry = {
  id: string
  saved_at: string
  story_id: string
  stories: Story
}

export default function LibraryPage() {
  const [saved, setSaved] = useState<SavedEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [userTier, setUserTier] = useState<'free' | 'premium'>('free')

  useEffect(() => {
    async function fetchData() {
      try {
        const supabase = createBrowserSupabaseClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('tier')
            .eq('id', user.id)
            .single()
          if (profile) setUserTier(profile.tier as 'free' | 'premium')
        }

        const res = await fetch('/api/library')
        if (res.ok) {
          const data = await res.json()
          setSaved(data.saved ?? [])
        }
      } catch {
        console.error('Failed to fetch library')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="relative min-h-screen pb-24 md:pb-8">
      <StarField />
      <NavBar tier={userTier} />

      <main className="relative z-10 max-w-6xl mx-auto px-4 pt-6">
        <h1 className="font-amiri text-3xl font-bold mb-2 text-text-primary">مكتبتي</h1>
        <p className="text-text-secondary text-sm mb-8 font-amiri">
          القصص التي حفظتِها
        </p>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton aspect-[3/4] rounded-2xl" />
            ))}
          </div>
        ) : saved.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-6">📚</div>
            <h2 className="font-amiri text-2xl text-text-secondary mb-3">
              لم تحفظي أي قصة بعد
            </h2>
            <p className="text-text-muted text-sm mb-8 leading-relaxed">
              تصفّحي القصص واضغطي على ⭐ حفظ أثناء القراءة
            </p>
            <Link href="/stories" className="btn-primary">
              استعرضي القصص
            </Link>
          </div>
        ) : (
          <>
            <p className="text-text-muted text-xs mb-6 font-amiri">
              {saved.length} {saved.length === 1 ? 'قصة محفوظة' : 'قصص محفوظة'}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {saved.map((entry, i) => (
                <StoryCard
                  key={entry.id}
                  story={entry.stories}
                  index={i}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
