'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { THEME_LIST, type Theme } from '@/lib/themes'

const LOADING_MESSAGES = [
  'نكتب قصتك...',
  'نرسم الصور...',
  'نضع اللمسات الأخيرة...',
  'قصتك جاهزة! ✨',
]

type Props = {
  onUpgradeRequired: () => void
}

export default function CreateForm({ onUpgradeRequired }: Props) {
  const router = useRouter()
  const [step, setStep] = useState<'form' | 'loading'>('form')
  const [childName, setChildName] = useState('')
  const [age, setAge] = useState(5)
  const [theme, setTheme] = useState<Theme | ''>('')
  const [error, setError] = useState('')
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!theme) {
      setError('يرجى اختيار موضوع القصة')
      return
    }

    setError('')
    setStep('loading')
    setLoadingMsgIdx(0)

    // Advance loading messages
    const interval = setInterval(() => {
      setLoadingMsgIdx((i) => {
        if (i < LOADING_MESSAGES.length - 2) return i + 1
        clearInterval(interval)
        return i
      })
    }, 4000)

    try {
      const res = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childName: childName.trim(), age, theme }),
      })

      if (res.status === 403) {
        const data = await res.json()
        clearInterval(interval)
        if (data.error === 'premium_required') {
          setStep('form')
          onUpgradeRequired()
          return
        }
      }

      if (!res.ok) throw new Error('Generation failed')

      const { storyId } = await res.json()
      setLoadingMsgIdx(LOADING_MESSAGES.length - 1)

      setTimeout(() => {
        clearInterval(interval)
        router.push(`/stories/${storyId}`)
      }, 1500)
    } catch {
      clearInterval(interval)
      setStep('form')
      setError('حدث خطأ أثناء إنشاء القصة، يرجى المحاولة مرة أخرى')
    }
  }

  if (step === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        {/* Animated stars */}
        <div className="relative w-32 h-32 mb-8">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-gold"
              style={{
                top: '50%',
                left: '50%',
                x: '-50%',
                y: '-50%',
              }}
              animate={{
                x: ['-50%', `${Math.cos((i / 8) * 2 * Math.PI) * 50 - 50}%`],
                y: ['-50%', `${Math.sin((i / 8) * 2 * Math.PI) * 50 - 50}%`],
                opacity: [0.3, 1, 0.3],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.25,
                ease: 'easeInOut',
              }}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center text-5xl">🌙</div>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={loadingMsgIdx}
            className="font-amiri text-2xl text-text-primary"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            {LOADING_MESSAGES[loadingMsgIdx]}
          </motion.p>
        </AnimatePresence>

        <p className="text-text-muted text-sm mt-4 font-amiri">
          قد يستغرق هذا دقيقة واحدة
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto px-4 py-8">
      <h1 className="font-amiri text-3xl font-bold text-center mb-2 gold-gradient">
        أنشئ قصة مخصصة
      </h1>
      <p className="text-text-secondary text-center text-sm mb-8">
        قصة باسم طفلك، تُرسم لها خصيصاً ✨
      </p>

      {error && (
        <div className="bg-rose/20 border border-rose/30 text-rose rounded-xl p-3 mb-6 text-sm text-center font-amiri">
          {error}
        </div>
      )}

      {/* Child name */}
      <div className="mb-6">
        <label className="block text-text-secondary text-sm mb-2 font-amiri">
          اسم الطفل (اختياري)
        </label>
        <input
          type="text"
          value={childName}
          onChange={(e) => setChildName(e.target.value)}
          className="input-base"
          placeholder="مثال: سارة، أحمد..."
          maxLength={30}
        />
      </div>

      {/* Age slider */}
      <div className="mb-8">
        <label className="block text-text-secondary text-sm mb-3 font-amiri">
          العمر{' '}
          <span className="text-gold font-bold text-lg font-amiri">{age}</span>{' '}
          سنوات
        </label>

        <div className="relative">
          <input
            type="range"
            min={2}
            max={10}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full h-2 appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to left, #252B5C ${((10 - age) / 8) * 100}%, #F4C842 ${((10 - age) / 8) * 100}%)`,
              borderRadius: '9999px',
            }}
            dir="ltr"
          />
          <div className="flex justify-between text-text-muted text-xs mt-1 font-amiri" dir="rtl">
            {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <span
                key={n}
                className={age === n ? 'text-gold font-bold' : ''}
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Theme selection */}
      <div className="mb-8">
        <label className="block text-text-secondary text-sm mb-3 font-amiri">
          الموضوع
        </label>
        <div className="grid grid-cols-2 gap-3">
          {THEME_LIST.map((t) => (
            <button
              type="button"
              key={t.key}
              onClick={() => setTheme(t.key)}
              className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                theme === t.key
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-night-border bg-night-surface text-text-secondary hover:border-gold/50'
              }`}
            >
              <div className="text-3xl mb-2">{t.emoji}</div>
              <div className="font-amiri font-bold text-sm">{t.ar}</div>
              <div className="text-xs text-text-muted mt-0.5">{t.description_ar}</div>
            </button>
          ))}
        </div>
      </div>

      <button type="submit" className="btn-primary w-full text-xl py-4">
        أنشئ القصة ✨
      </button>
    </form>
  )
}
