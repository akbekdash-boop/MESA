'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { THEMES, type Theme } from '@/lib/themes'

type Story = {
  id: string
  title_ar: string
  title_en: string
  theme: string
  child_age: number | null
  pages: Array<{ image_url: string }>
  generated_date: string
  is_personalized: boolean
}

type Props = {
  story: Story
  index?: number
  locked?: boolean
  onLockedClick?: () => void
}

function isNew(dateStr: string): boolean {
  const generated = new Date(dateStr)
  const now = new Date()
  return now.getTime() - generated.getTime() < 24 * 60 * 60 * 1000
}

export default function StoryCard({ story, index = 0, locked = false, onLockedClick }: Props) {
  const coverImage = story.pages[0]?.image_url
  const theme = THEMES[story.theme as Theme]
  const isNewStory = isNew(story.generated_date)

  const content = (
    <motion.div
      className="relative glass-card overflow-hidden group cursor-pointer"
      style={{ borderRadius: '1rem' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Cover image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-night-surface">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={story.title_ar}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-5xl">
            {theme?.emoji ?? '📖'}
          </div>
        )}

        {/* Lock overlay */}
        {locked && (
          <div className="absolute inset-0 bg-night-deep/70 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">🔒</div>
              <p className="text-text-secondary text-xs font-amiri">ترقية لفتح</p>
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {isNewStory && (
            <span className="bg-gold text-night-deep text-xs font-bold px-2 py-0.5 rounded-full font-amiri">
              جديد
            </span>
          )}
          {story.is_personalized && (
            <span className="bg-rose/80 text-white text-xs px-2 py-0.5 rounded-full font-amiri">
              مخصصة ✦
            </span>
          )}
        </div>

        {/* Theme tag */}
        <div className="absolute bottom-2 left-2">
          <span className="bg-night-deep/70 text-text-secondary text-xs px-2 py-1 rounded-full font-amiri backdrop-blur-sm">
            {theme?.emoji} {theme?.ar}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-amiri text-base font-bold text-text-primary leading-snug mb-1 line-clamp-2">
          {story.title_ar}
        </h3>
        {story.child_age && (
          <p className="text-text-muted text-xs font-amiri">
            للعمر {story.child_age} سنوات
          </p>
        )}
      </div>

      {/* Gold border on hover */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-gold/40 transition-all duration-300 pointer-events-none" />
    </motion.div>
  )

  if (locked) {
    return (
      <button onClick={onLockedClick} className="block w-full text-right">
        {content}
      </button>
    )
  }

  return (
    <Link href={`/stories/${story.id}`} className="block">
      {content}
    </Link>
  )
}
