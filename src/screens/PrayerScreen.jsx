import React, { useState, useMemo } from 'react'
import dayjs from 'dayjs'
import usePrayerTimes from '../hooks/usePrayerTimes'
import useStreak from '../hooks/useStreak'
import PrayerCard from '../components/PrayerCard'
import StreakBadge from '../components/StreakBadge'

function toHijri(date) {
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

export default function PrayerScreen() {
  const { location, setLocation, requestLocation, nextPrayer, isNearPrayer, getFormattedTimes } = usePrayerTimes()
  const { prayers, togglePrayer, streak, getWeekHeatmap } = useStreak()
  const [showLocationInput, setShowLocationInput] = useState(false)
  const [cityInput, setCityInput] = useState('')

  const formattedTimes = getFormattedTimes()
  const weekHeatmap = getWeekHeatmap()
  const hijriDate = useMemo(() => toHijri(new Date()), [])

  const handleCitySubmit = (e) => {
    e.preventDefault()
    if (cityInput.trim()) {
      // Store city name for display, keep existing coords or use default
      setLocation({ ...location, city: cityInput.trim() })
      setShowLocationInput(false)
      setCityInput('')
    }
  }

  return (
    <div className="page-enter min-h-full px-4 pt-5 pb-4 space-y-5">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl text-[#F0EAD6] font-medium">Prayer Times</h1>
        <p className="font-body text-xs text-[#7A7A8A] mt-1">{hijriDate}</p>
        <p className="font-body text-xs text-[#7A7A8A]">{dayjs().format('dddd, MMMM D, YYYY')}</p>
      </div>

      {/* Location */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span className="font-body text-sm text-[#F0EAD6]">{location?.city || 'Your Location'}</span>
        </div>
        <button
          onClick={() => setShowLocationInput(!showLocationInput)}
          className="font-body text-xs text-gold underline underline-offset-2"
        >
          Change
        </button>
      </div>

      {/* Location input modal */}
      {showLocationInput && (
        <form onSubmit={handleCitySubmit} className="mizan-card flex gap-2">
          <input
            type="text"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Enter city name..."
            className="flex-1 bg-transparent font-body text-sm text-[#F0EAD6] placeholder-[#7A7A8A] outline-none"
            autoFocus
          />
          <button type="submit" className="text-gold font-body text-sm font-medium">
            Save
          </button>
          <button
            type="button"
            onClick={requestLocation}
            className="text-[#7A7A8A] font-body text-xs"
          >
            Use GPS
          </button>
        </form>
      )}

      {/* Prayer times list */}
      <div className="mizan-card divide-y divide-[rgba(201,168,76,0.08)]">
        {formattedTimes.map((prayer) => (
          <PrayerCard
            key={prayer.key}
            prayer={prayer}
            prayed={prayer.fard ? prayers[prayer.key] : false}
            onToggle={togglePrayer}
            isNext={nextPrayer?.key === prayer.key}
            isNearPrayer={isNearPrayer && nextPrayer?.key === prayer.key}
          />
        ))}
      </div>

      {/* Week heatmap */}
      <div className="mizan-card">
        <h3 className="font-display text-base text-[#F0EAD6] font-medium mb-3">This Week</h3>
        <div className="flex items-end gap-2 justify-center mb-4">
          {weekHeatmap.map(({ date, count }, i) => {
            const isToday = date.format('YYYY-MM-DD') === dayjs().format('YYYY-MM-DD')
            let bgColor
            if (count === 5) bgColor = 'rgba(201,168,76,0.9)'
            else if (count >= 3) bgColor = 'rgba(201,168,76,0.5)'
            else if (count >= 1) bgColor = 'rgba(201,168,76,0.25)'
            else bgColor = 'rgba(255,255,255,0.06)'

            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div
                  className="rounded-md transition-all"
                  style={{
                    width: '32px',
                    height: `${12 + count * 6}px`,
                    minHeight: '12px',
                    backgroundColor: bgColor,
                    border: isToday ? '1.5px solid rgba(201,168,76,0.6)' : '1px solid transparent',
                  }}
                />
                <span className="font-body text-[10px] text-[#7A7A8A]">
                  {date.format('dd')[0]}
                </span>
                {count > 0 && (
                  <span className="font-body text-[9px] text-gold">{count}/5</span>
                )}
              </div>
            )
          })}
        </div>

        {/* Streak stats */}
        <div className="border-t border-[rgba(201,168,76,0.1)] pt-3">
          <StreakBadge current={streak.current} best={streak.best} />
        </div>
      </div>
    </div>
  )
}
