'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState, useCallback } from 'react'
import NavBar from '@/components/NavBar'
import StarField from '@/components/StarField'
import StoryCard from '@/components/StoryCard'
import ThemeFilter from '@/components/ThemeFilter'
import WeeklyBanner from '@/components/WeeklyBanner'
import UpgradeModal from '@/components/UpgradeModal'
import type { Story } from '@/lib/supabase'

type ApiStory = Story & { pages: Array<{ image_url: string }> }

export default function StoriesPage() {
  const [stories, setStories] = useState<ApiStory[]>([])
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState('all')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [weeklyCount, setWeeklyCount] = useState(0)
  const [userTier, setUserTier] = useState<'free' | 'premium'>('free')
  const [upgradeOpen, setUpgradeOpen] = useState(false)
  const [upgradeReason, setUpgradeReason] = useState<'weekly_limit' | 'premium_required'>('weekly_limit')

  const LIMIT = 12

  const fetchStories = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/stories?theme=${theme}&page=${page}&limit=${LIMIT}`)
      if (!res.ok) throw new Error('Failed to fetch')

      const count = res.headers.get('X-Weekly-Count')
      const tier = res.headers.get('X-User-Tier')
      if (count) setWeeklyCount(parseInt(count, 10))
      if (tier) setUserTier(tier as 'free' | 'premium')

      const data = await res.json()
      setStories(data.stories)
      setTotal(data.total)
    } catch {
      console.error('Failed to fetch stories')
    } finally {
      setLoading(false)
    }
  }, [theme, page])

  useEffect(() => {
    fetchStories()
  }, [fetchStories])

  // Reset page on theme change
  useEffect(() => {
    setPage(1)
  }, [theme])

  function openUpgrade(reason: 'weekly_limit' | 'premium_required' = 'weekly_limit') {
    setUpgradeReason(reason)
    setUpgradeOpen(true)
  }

  const isLocked = userTier === 'free' && weeklyCount >= 3
  const totalPages = Math.ceil(total / LIMIT)

  return (
    <div className="relative min-h-screen pb-24 md:pb-8">
      <StarField />
      <NavBar tier={userTier} />

      <main className="relative z-10 max-w-6xl mx-auto px-4 pt-6">
        {/* Weekly banner for free users */}
        {userTier === 'free' && (
          <div className="mb-6">
            <WeeklyBanner
              count={weeklyCount}
              onUpgradeClick={() => openUpgrade('weekly_limit')}
            />
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-amiri text-3xl font-bold text-text-primary">
            القصص
          </h1>
          <p className="text-text-muted text-sm font-amiri">
            {total > 0 ? `${total} قصة` : ''}
          </p>
        </div>

        {/* Theme filter */}
        <div className="mb-6">
          <ThemeFilter selected={theme} onChange={setTheme} />
        </div>

        {/* Stories grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton aspect-[3/4] rounded-2xl" />
            ))}
          </div>
        ) : stories.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🌙</div>
            <p className="font-amiri text-xl text-text-secondary">
              لا توجد قصص بعد
            </p>
            <p className="text-text-muted text-sm mt-2">
              سيتم نشر قصص جديدة قريباً
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {stories.map((story, i) => (
              <StoryCard
                key={story.id}
                story={story}
                index={i}
                locked={isLocked}
                onLockedClick={() => openUpgrade('weekly_limit')}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-secondary px-4 py-2 text-sm disabled:opacity-30"
            >
              ← السابق
            </button>

            <span className="text-text-secondary text-sm font-amiri">
              {page} / {totalPages}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn-secondary px-4 py-2 text-sm disabled:opacity-30"
            >
              التالي →
            </button>
          </div>
        )}
      </main>

      <UpgradeModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        reason={upgradeReason}
      />
    </div>
  )
}
