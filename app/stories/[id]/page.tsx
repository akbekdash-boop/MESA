'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import StoryReader from '@/components/StoryReader'
import UpgradeModal from '@/components/UpgradeModal'
import StarField from '@/components/StarField'
import type { Story } from '@/lib/supabase'

type Props = {
  params: { id: string }
}

export default function StoryPage({ params }: Props) {
  const router = useRouter()
  const [story, setStory] = useState<Story | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [loading, setLoading] = useState(true)
  const [upgradeOpen, setUpgradeOpen] = useState(false)
  const [resetDate, setResetDate] = useState<string | undefined>()

  useEffect(() => {
    async function fetchStory() {
      try {
        const res = await fetch(`/api/stories/${params.id}`)

        if (res.status === 403) {
          const data = await res.json()
          if (data.error === 'weekly_limit') {
            setResetDate(data.resetDate)
            setUpgradeOpen(true)
            setLoading(false)
            return
          }
          router.push('/stories')
          return
        }

        if (!res.ok) {
          router.push('/stories')
          return
        }

        const data = await res.json()
        setStory(data.story)

        // Check if saved
        const libRes = await fetch('/api/library')
        if (libRes.ok) {
          const lib = await libRes.json()
          const found = lib.saved?.some(
            (s: { story_id: string }) => s.story_id === params.id
          )
          setIsSaved(!!found)
        }
      } catch {
        router.push('/stories')
      } finally {
        setLoading(false)
      }
    }

    fetchStory()
  }, [params.id, router])

  async function handleSave() {
    await fetch(`/api/stories/${params.id}/save`, { method: 'POST' })
    setIsSaved(true)
  }

  async function handleUnsave() {
    await fetch(`/api/stories/${params.id}/save`, { method: 'DELETE' })
    setIsSaved(false)
  }

  if (loading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <StarField />
        <div className="relative z-10 text-center">
          <div className="text-6xl mb-4 animate-float">📖</div>
          <p className="font-amiri text-xl text-text-secondary">جاري تحميل القصة...</p>
        </div>
      </div>
    )
  }

  if (!story) {
    return (
      <>
        <div className="relative min-h-screen flex items-center justify-center">
          <StarField />
          <div className="relative z-10 text-center">
            <div className="text-6xl mb-4">🌙</div>
            <p className="font-amiri text-xl text-text-secondary">القصة غير متاحة</p>
          </div>
        </div>
        <UpgradeModal
          open={upgradeOpen}
          onClose={() => {
            setUpgradeOpen(false)
            router.push('/stories')
          }}
          reason="weekly_limit"
          resetDate={resetDate}
        />
      </>
    )
  }

  return (
    <>
      <StoryReader
        story={story}
        isSaved={isSaved}
        onSave={handleSave}
        onUnsave={handleUnsave}
      />
      <UpgradeModal
        open={upgradeOpen}
        onClose={() => {
          setUpgradeOpen(false)
          router.push('/stories')
        }}
        reason="weekly_limit"
        resetDate={resetDate}
      />
    </>
  )
}
