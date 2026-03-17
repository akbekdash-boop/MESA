import React, { useState } from 'react'
import dayjs from 'dayjs'
import { duas } from '../data/duas'

const STORAGE_PREFIX = 'mizan_dua_'

function getTodayIndex() {
  const today = new Date()
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000)
  return (dayOfYear - 1) % duas.length
}

function getStorageKey(date) {
  return `${STORAGE_PREFIX}${date.format('YYYY-MM-DD')}`
}

export default function DuaScreen() {
  const todayIndex = getTodayIndex()
  const today = dayjs()

  const [offset, setOffset] = useState(0) // 0 = today, -1 = yesterday, etc.
  const viewIndex = ((todayIndex + offset) % duas.length + duas.length) % duas.length
  const viewDate = today.add(offset, 'day')
  const currentDua = duas[viewIndex]
  const isToday = offset === 0

  const storageKey = getStorageKey(viewDate)
  const [completed, setCompleted] = useState(() => {
    try {
      const data = localStorage.getItem(getStorageKey(today))
      return data ? JSON.parse(data).completed : false
    } catch { return false }
  })

  const [copied, setCopied] = useState(false)

  const markCompleted = () => {
    localStorage.setItem(storageKey, JSON.stringify({ completed: true }))
    if (isToday) setCompleted(true)
  }

  const handleCopy = async () => {
    const text = `${currentDua.arabic}\n\n${currentDua.transliteration}\n\n"${currentDua.translation}"\n\n${currentDua.source}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard not available */
    }
  }

  const getDayLabel = (off) => {
    if (off === 0) return today.format('dddd, MMMM D')
    if (off === -1) return 'Yesterday'
    if (off === 1) return 'Tomorrow'
    return viewDate.format('MMM D')
  }

  // Check if a past date was completed
  const isPastCompleted = () => {
    try {
      const data = localStorage.getItem(storageKey)
      return data ? JSON.parse(data).completed : false
    } catch { return false }
  }
  const viewCompleted = isToday ? completed : isPastCompleted()

  return (
    <div className="page-enter min-h-full px-4 pt-5 pb-4 space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-2xl text-[#F0EAD6] font-medium">Daily Dua</h1>
          <p className="font-body text-xs text-[#7A7A8A] mt-1">{getDayLabel(offset)}</p>
        </div>
        <span className="gold-pill">{currentDua.category}</span>
      </div>

      {/* Dua Card — ornate border */}
      <div
        className="relative rounded-2xl p-5 space-y-4 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(26,29,39,0.9) 50%, rgba(201,168,76,0.05) 100%)',
          border: '1px solid rgba(201,168,76,0.25)',
          boxShadow: '0 0 40px rgba(201,168,76,0.05), inset 0 0 40px rgba(201,168,76,0.03)',
        }}
      >
        {/* Corner ornaments */}
        <div className="absolute top-3 left-3 w-6 h-6 opacity-30">
          <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1">
            <path d="M1 1h8M1 1v8M23 1h-8M23 1v8M1 23h8M1 23v-8M23 23h-8M23 23v-8"/>
          </svg>
        </div>
        <div className="absolute top-3 right-3 w-6 h-6 opacity-30">
          <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1">
            <path d="M1 1h8M1 1v8M23 1h-8M23 1v8M1 23h8M1 23v-8M23 23h-8M23 23v-8"/>
          </svg>
        </div>
        <div className="absolute bottom-3 left-3 w-6 h-6 opacity-30">
          <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1">
            <path d="M1 1h8M1 1v8M23 1h-8M23 1v8M1 23h8M1 23v-8M23 23h-8M23 23v-8"/>
          </svg>
        </div>
        <div className="absolute bottom-3 right-3 w-6 h-6 opacity-30">
          <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1">
            <path d="M1 1h8M1 1v8M23 1h-8M23 1v8M1 23h8M1 23v-8M23 23h-8M23 23v-8"/>
          </svg>
        </div>

        {/* Arabic text */}
        <p
          className="font-arabic text-gold leading-loose px-4"
          style={{ fontSize: '1.35rem', direction: 'rtl', lineHeight: '2.2' }}
        >
          {currentDua.arabic}
        </p>

        {/* Divider */}
        <div className="flex items-center gap-3 px-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[rgba(201,168,76,0.3)]" />
          <span className="text-gold text-xs opacity-60">✦</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[rgba(201,168,76,0.3)]" />
        </div>

        {/* Transliteration */}
        <p className="font-body text-sm italic text-[#7A7A8A] leading-relaxed px-4">
          {currentDua.transliteration}
        </p>

        {/* Translation */}
        <p className="font-body text-sm text-[#F0EAD6] leading-relaxed px-4">
          {currentDua.translation}
        </p>

        {/* Source */}
        <p className="font-body text-xs text-[#7A7A8A]/60">{currentDua.source}</p>
      </div>

      {/* Action buttons */}
      <div className="space-y-3">
        <button
          onClick={markCompleted}
          disabled={viewCompleted}
          className={`gold-btn flex items-center justify-center gap-2 ${
            viewCompleted ? 'cursor-default' : ''
          }`}
          style={viewCompleted ? { backgroundColor: 'rgba(74,124,89,0.25)', color: '#4A7C59' } : {}}
        >
          {viewCompleted ? (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8l4 4L14 4" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Made This Dua ✓
            </>
          ) : (
            'I Made This Dua'
          )}
        </button>

        <button
          onClick={handleCopy}
          className="gold-btn-outline flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8l4 4L14 4" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Copied ✓
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
              </svg>
              Share Dua
            </>
          )}
        </button>
      </div>

      {/* Navigation arrows */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setOffset((o) => o - 1)}
          className="flex items-center gap-2 text-[#7A7A8A] font-body text-sm active:text-gold transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Yesterday
        </button>

        {offset < 0 && (
          <button
            onClick={() => setOffset((o) => o + 1)}
            className="flex items-center gap-2 text-[#7A7A8A] font-body text-sm active:text-gold transition-colors"
          >
            Tomorrow
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
