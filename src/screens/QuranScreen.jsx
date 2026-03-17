import React, { useState, useEffect, useRef } from 'react'
import dayjs from 'dayjs'
import { ayahs } from '../data/ayahs'
import AyahCard from '../components/AyahCard'

const STORAGE_PREFIX = 'mizan_quran_'

function getTodayIndex() {
  const today = new Date()
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000)
  return (dayOfYear - 1) % ayahs.length
}

function getStorageKey(date) {
  return `${STORAGE_PREFIX}${date.format('YYYY-MM-DD')}`
}

export default function QuranScreen() {
  const todayIndex = getTodayIndex()
  const today = dayjs()

  const [isRead, setIsRead] = useState(() => {
    try {
      const key = getStorageKey(today)
      const data = localStorage.getItem(key)
      return data ? JSON.parse(data).read : false
    } catch { return false }
  })

  const [mode, setMode] = useState('ayah') // 'ayah' | '5min'
  const [timerActive, setTimerActive] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(300)
  const [timerDone, setTimerDone] = useState(false)
  const [viewIndex, setViewIndex] = useState(todayIndex)
  const timerRef = useRef(null)

  const currentAyah = ayahs[viewIndex]
  const isToday = viewIndex === todayIndex
  const dayNumber = (viewIndex % ayahs.length) + 1

  useEffect(() => {
    if (timerActive && timerSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((s) => {
          if (s <= 1) {
            clearInterval(timerRef.current)
            setTimerActive(false)
            setTimerDone(true)
            return 0
          }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [timerActive])

  const markRead = () => {
    const key = getStorageKey(today)
    localStorage.setItem(key, JSON.stringify({ read: true, mode }))
    setIsRead(true)
  }

  const resetTimer = () => {
    clearInterval(timerRef.current)
    setTimerActive(false)
    setTimerSeconds(300)
    setTimerDone(false)
  }

  const toggleTimer = () => {
    if (timerDone) {
      resetTimer()
      return
    }
    setTimerActive((a) => !a)
  }

  const formatTimer = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const past7Indices = Array.from({ length: 7 }, (_, i) => {
    const idx = todayIndex - (6 - i)
    return idx < 0 ? idx + ayahs.length : idx
  })

  return (
    <div className="page-enter min-h-full px-4 pt-5 pb-4 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-[#F0EAD6] font-medium">Today's Ayah</h1>
          <p className="font-body text-xs text-[#7A7A8A] mt-1">Day {dayNumber} of 30</p>
        </div>
        {/* Mode toggle */}
        <button
          onClick={() => {
            setMode((m) => (m === 'ayah' ? '5min' : 'ayah'))
            resetTimer()
          }}
          className="flex items-center gap-2 bg-surface border border-[rgba(201,168,76,0.2)] rounded-xl px-3 py-2"
        >
          <span className="font-body text-xs text-[#7A7A8A]">
            {mode === 'ayah' ? 'Quick' : '5 Min'}
          </span>
          <div
            className="relative w-9 h-5 rounded-full transition-colors"
            style={{ backgroundColor: mode === '5min' ? 'rgba(201,168,76,0.4)' : 'rgba(255,255,255,0.1)' }}
          >
            <div
              className="absolute top-0.5 w-4 h-4 rounded-full bg-gold transition-transform"
              style={{ left: mode === '5min' ? '18px' : '2px' }}
            />
          </div>
        </button>
      </div>

      {/* Ayah Card */}
      <div className="mizan-card">
        <AyahCard ayah={currentAyah} large={true} />
      </div>

      {/* 5-Min Timer */}
      {mode === '5min' && (
        <div className="mizan-card text-center space-y-3">
          {timerDone ? (
            <div className="space-y-2">
              <p className="font-arabic text-gold text-xl" style={{ direction: 'rtl' }}>
                جزاك الله خيراً
              </p>
              <p className="font-body text-sm text-[#F0EAD6]">JazakAllahu Khairan</p>
              <p className="font-body text-xs text-[#7A7A8A]">May Allah reward you with good</p>
              <button onClick={resetTimer} className="text-gold font-body text-sm underline">
                Read again
              </button>
            </div>
          ) : (
            <>
              <p
                className="font-display tabular-nums"
                style={{ fontSize: '2.5rem', color: timerActive ? '#C9A84C' : '#F0EAD6' }}
              >
                {formatTimer(timerSeconds)}
              </p>
              <button
                onClick={toggleTimer}
                className="gold-btn-outline w-auto px-8"
              >
                {timerActive ? 'Pause' : timerSeconds === 300 ? 'Start Reading' : 'Resume'}
              </button>
            </>
          )}
        </div>
      )}

      {/* Read button */}
      {isToday && (
        <button
          onClick={markRead}
          disabled={isRead}
          className={`gold-btn flex items-center justify-center gap-2 ${
            isRead ? 'opacity-80 cursor-default' : ''
          }`}
          style={isRead ? { backgroundColor: 'rgba(74,124,89,0.25)', color: '#4A7C59' } : {}}
        >
          {isRead ? (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8l4 4L14 4" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Read Today ✓
            </>
          ) : (
            'I Read This'
          )}
        </button>
      )}

      {/* Past ayahs */}
      <div>
        <h3 className="font-display text-sm text-[#7A7A8A] mb-2">Past 7 Days</h3>
        <div className="space-y-1">
          {past7Indices.map((idx, i) => {
            const a = ayahs[idx]
            const dayOffset = 6 - i
            const d = today.subtract(dayOffset, 'day')
            const isCurrentView = idx === viewIndex
            const readKey = getStorageKey(d)
            let wasRead = false
            try {
              const data = localStorage.getItem(readKey)
              if (data) wasRead = JSON.parse(data).read
            } catch { /* ignore */ }

            return (
              <button
                key={idx}
                onClick={() => setViewIndex(idx)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between ${
                  isCurrentView
                    ? 'bg-[rgba(201,168,76,0.12)] border border-[rgba(201,168,76,0.3)]'
                    : 'hover:bg-[rgba(255,255,255,0.04)]'
                }`}
              >
                <div>
                  <p className="font-body text-xs text-[#7A7A8A]">
                    {dayOffset === 0 ? 'Today' : d.format('MMM D')}
                  </p>
                  <p className="font-body text-sm text-[#F0EAD6] truncate max-w-[200px]">
                    {a.surah} · {a.surahNumber}:{a.ayahNumber}
                  </p>
                </div>
                {wasRead && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7l3.5 3.5L12 3" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
