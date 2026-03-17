'use client'

import { useState } from 'react'
import Link from 'next/link'
import PageTurn from './PageTurn'
import type { Story } from '@/lib/supabase'
import { THEMES, type Theme } from '@/lib/themes'

type Props = {
  story: Story
  isSaved: boolean
  onSave: () => void
  onUnsave: () => void
}

export default function StoryReader({ story, isSaved, onSave, onUnsave }: Props) {
  const [showEnglish, setShowEnglish] = useState(false)
  const [saving, setSaving] = useState(false)
  const theme = THEMES[story.theme as Theme]

  const isLastPage = false // PageTurn tracks this internally

  async function handleSaveToggle() {
    setSaving(true)
    try {
      if (isSaved) {
        await onUnsave()
      } else {
        await onSave()
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-night-deep" dir="rtl">
      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-night-border bg-night-deep/90 backdrop-blur-sm">
        <Link
          href="/stories"
          className="text-text-secondary hover:text-text-primary transition-colors text-sm font-amiri flex items-center gap-1"
        >
          ← عودة
        </Link>

        <div className="flex-1 px-4 text-center">
          <h1 className="font-amiri text-base font-bold text-text-primary truncate">
            {story.title_ar}
          </h1>
          <p className="text-text-muted text-xs">
            {theme?.emoji} {theme?.ar}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowEnglish((v) => !v)}
            className={`text-xs px-2 py-1 rounded-full border transition-all font-lora ${
              showEnglish
                ? 'border-gold text-gold bg-gold/10'
                : 'border-night-border text-text-muted'
            }`}
            dir="ltr"
          >
            EN
          </button>

          <button
            onClick={handleSaveToggle}
            disabled={saving}
            className={`text-sm font-amiri px-3 py-1 rounded-full border transition-all ${
              isSaved
                ? 'border-gold bg-gold/20 text-gold'
                : 'border-night-border text-text-muted hover:border-gold/50'
            }`}
          >
            {saving ? '...' : isSaved ? '⭐ محفوظة' : '☆ حفظ'}
          </button>
        </div>
      </div>

      {/* Story content */}
      <div className="flex-1 overflow-hidden">
        <PageTurn pages={story.pages} showEnglish={showEnglish} />
      </div>
    </div>
  )
}
