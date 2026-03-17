'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import type { StoryPage } from '@/lib/supabase'

type Props = {
  pages: StoryPage[]
  showEnglish?: boolean
}

export default function PageTurn({ pages, showEnglish = false }: Props) {
  const [currentPage, setCurrentPage] = useState(0)
  const [direction, setDirection] = useState(0) // -1 = going back, 1 = going forward

  const page = pages[currentPage]
  const total = pages.length

  function goNext() {
    if (currentPage < total - 1) {
      setDirection(1)
      setCurrentPage((p) => p + 1)
    }
  }

  function goPrev() {
    if (currentPage > 0) {
      setDirection(-1)
      setCurrentPage((p) => p - 1)
    }
  }

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0,
      rotateY: dir > 0 ? -8 : 8,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      rotateY: dir > 0 ? 8 : -8,
    }),
  }

  return (
    <div className="flex flex-col h-full" dir="rtl">
      {/* Page content */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute inset-0 flex flex-col"
          >
            {/* Illustration — 60% */}
            <div className="relative h-[60%] bg-night-surface overflow-hidden">
              {page.image_url ? (
                <Image
                  src={page.image_url}
                  alt={`صفحة ${page.page_number}`}
                  fill
                  className="object-cover"
                  priority={currentPage === 0}
                  sizes="100vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-8xl">
                  📖
                </div>
              )}
              {/* Gradient to blend into text area */}
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-night-deep to-transparent" />
            </div>

            {/* Text — 40% */}
            <div className="flex-1 px-6 py-6 flex flex-col justify-center bg-night-deep">
              <p className="story-text text-text-primary text-center leading-relaxed">
                {page.text_ar}
              </p>
              {showEnglish && (
                <p className="font-lora text-sm text-text-muted text-center mt-3 leading-relaxed" dir="ltr">
                  {page.text_en}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="relative z-10 bg-night-deep px-6 pb-6 pt-2 flex items-center justify-between gap-4">
        {/* Right = previous (RTL: right is "back") */}
        <button
          onClick={goPrev}
          disabled={currentPage === 0}
          className="w-12 h-12 rounded-full border border-night-border flex items-center justify-center text-text-secondary hover:border-gold hover:text-gold transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="الصفحة السابقة"
        >
          ←
        </button>

        {/* Progress dots */}
        <div className="flex items-center gap-2">
          {pages.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > currentPage ? 1 : -1)
                setCurrentPage(i)
              }}
              className={`rounded-full transition-all duration-300 ${
                i === currentPage
                  ? 'w-5 h-2 bg-gold'
                  : 'w-2 h-2 bg-night-border hover:bg-text-muted'
              }`}
              aria-label={`صفحة ${i + 1}`}
            />
          ))}
        </div>

        {/* Left = next (RTL: left is "forward") */}
        <button
          onClick={goNext}
          disabled={currentPage === total - 1}
          className="w-12 h-12 rounded-full border border-night-border flex items-center justify-center text-text-secondary hover:border-gold hover:text-gold transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="الصفحة التالية"
        >
          →
        </button>
      </div>
    </div>
  )
}
