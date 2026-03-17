import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import usePrayerTimes from '../hooks/usePrayerTimes'
import useStreak from '../hooks/useStreak'
import { ayahs } from '../data/ayahs'
import { duas } from '../data/duas'

function toHijri(date) {
  // Simple Hijri approximation (accurate within a day or two)
  const jd = Math.floor((date.getTime() / 86400000) + 2440587.5)
  const l = jd - 1948440 + 10632
  const n = Math.floor((l - 1) / 10631)
  const remaining = l - 10631 * n + 354
  const j = Math.floor((10985 - remaining) / 5316) * Math.floor((50 * remaining) / 17719)
    + Math.floor(remaining / 5670) * Math.floor((43 * remaining) / 15238)
  const r = remaining - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50)
    - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29
  const month = Math.floor((24 * r) / 709)
  const day = r - Math.floor((709 * month) / 24)
  const year = 30 * n + j - 30

  const HIJRI_MONTHS = [
    'Muharram', 'Safar', 'Rabi\' al-Awwal', 'Rabi\' al-Thani',
    'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Sha\'ban',
    'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
  ]
  return `${day} ${HIJRI_MONTHS[month - 1]} ${year} AH`
}

const PRAYER_LABELS = {
  fajr: { en: 'Fajr', ar: 'الفجر' },
  dhuhr: { en: 'Dhuhr', ar: 'الظهر' },
  asr: { en: 'Asr', ar: 'العصر' },
  maghrib: { en: 'Maghrib', ar: 'المغرب' },
  isha: { en: 'Isha', ar: 'العشاء' },
}

export default function HomeScreen() {
  const navigate = useNavigate()
  const { nextPrayer, countdown, isNearPrayer, requestLocation, location } = usePrayerTimes()
  const { prayers, togglePrayer, streak, fardPrayers } = useStreak()

  const today = new Date()
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000)
  const ayah = ayahs[(dayOfYear - 1) % ayahs.length]
  const dua = duas[(dayOfYear - 1) % duas.length]

  const hijriDate = useMemo(() => toHijri(today), [])
  const gregorianDate = dayjs().format('dddd, MMMM D')

  const quranReadKey = `mizan_quran_${dayjs().format('YYYY-MM-DD')}`
  const duaKey = `mizan_dua_${dayjs().format('YYYY-MM-DD')}`

  let quranRead = false
  let duaCompleted = false
  try {
    const qd = localStorage.getItem(quranReadKey)
    if (qd) quranRead = JSON.parse(qd).read
    const dd = localStorage.getItem(duaKey)
    if (dd) duaCompleted = JSON.parse(dd).completed
  } catch { /* ignore */ }

  const hasLocation = !!localStorage.getItem('mizan_location')

  return (
    <div className="page-enter min-h-full px-4 pt-5 pb-4 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="font-arabic text-gold text-lg leading-snug" style={{ direction: 'rtl' }}>
            السلام عليكم
          </p>
          <p className="font-body text-xs text-[#7A7A8A] mt-1">{gregorianDate}</p>
        </div>
        <div className="text-right">
          <p className="font-body text-xs text-[#7A7A8A] leading-relaxed max-w-[140px]">{hijriDate}</p>
        </div>
      </div>

      {/* Location prompt if no location */}
      {!hasLocation && (
        <div className="mizan-card text-center py-5 space-y-3">
          <p className="text-2xl">📍</p>
          <p className="font-body text-sm text-[#F0EAD6]">Allow location for accurate prayer times</p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={requestLocation}
              className="bg-gold text-bg font-body font-semibold text-sm px-5 py-2 rounded-xl active:scale-95 transition-all"
            >
              Use My Location
            </button>
          </div>
        </div>
      )}

      {/* Next Prayer Banner */}
      {nextPrayer && (
        <div
          className={`mizan-card p-4 transition-all duration-700 ${
            isNearPrayer ? 'glow-gold border-[rgba(201,168,76,0.5)]' : ''
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-body text-xs text-[#7A7A8A] mb-1">Next Prayer</p>
              <p className="font-display text-2xl text-[#F0EAD6] font-medium leading-tight">
                {nextPrayer.ar} · {nextPrayer.en}
              </p>
              <p className="font-body text-sm text-gold mt-1 tabular-nums">{countdown}</p>
            </div>
            <div className="flex items-center">
              <span className="pulse-gold w-3 h-3 rounded-full bg-gold block" />
            </div>
          </div>
        </div>
      )}

      {/* Prayer Log Card */}
      <div
        className="mizan-card cursor-pointer active:scale-[0.99] transition-all"
        onClick={() => navigate('/prayers')}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-base text-[#F0EAD6] font-medium">Today's Prayers</h3>
          <svg className="text-[#7A7A8A]" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="flex flex-wrap gap-2 mb-3" onClick={(e) => e.stopPropagation()}>
          {fardPrayers.map((key) => (
            <button
              key={key}
              onClick={() => togglePrayer(key)}
              className={`prayer-pill ${prayers[key] ? 'prayer-pill-done' : 'prayer-pill-empty'}`}
            >
              {prayers[key] && <span className="mr-1 text-xs">✓</span>}
              {PRAYER_LABELS[key].en}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-sm">🔥</span>
          <span className="font-body text-sm text-gold font-medium">
            {streak.current} day streak
          </span>
        </div>
      </div>

      {/* Quran Card */}
      <div
        className="mizan-card cursor-pointer active:scale-[0.99] transition-all"
        onClick={() => navigate('/quran')}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display text-base text-[#F0EAD6] font-medium">Today's Ayah</h3>
          {quranRead ? (
            <span className="text-accent-green text-sm font-body font-medium flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l3.5 3.5L12 3" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Read ✓
            </span>
          ) : (
            <svg className="text-[#7A7A8A]" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
        {ayah && (
          <>
            <p
              className="font-arabic text-gold text-base leading-relaxed truncate mb-1"
              style={{ direction: 'rtl' }}
            >
              {ayah.arabic}
            </p>
            <p className="font-body text-xs text-[#7A7A8A]">
              {ayah.surah} · {ayah.surahNumber}:{ayah.ayahNumber}
            </p>
            <button
              className="mt-3 text-sm font-body font-medium text-gold flex items-center gap-1"
            >
              Read Today's Ayah <span>→</span>
            </button>
          </>
        )}
      </div>

      {/* Dua Card */}
      <div
        className="mizan-card cursor-pointer active:scale-[0.99] transition-all"
        onClick={() => navigate('/dua')}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display text-base text-[#F0EAD6] font-medium">Today's Dua</h3>
          {duaCompleted ? (
            <span className="text-accent-green text-sm font-body font-medium flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l3.5 3.5L12 3" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Done ✓
            </span>
          ) : (
            <svg className="text-[#7A7A8A]" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
        {dua && (
          <>
            <p
              className="font-arabic text-gold text-xl leading-loose"
              style={{ direction: 'rtl' }}
            >
              {dua.arabic.split(' ').slice(0, 3).join(' ')}…
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="gold-pill">{dua.category}</span>
            </div>
            <button
              className="mt-3 text-sm font-body font-medium text-gold flex items-center gap-1"
            >
              Open Dua <span>→</span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}
