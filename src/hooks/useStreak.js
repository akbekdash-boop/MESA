import { useState, useCallback } from 'react'
import dayjs from 'dayjs'

const FARD_PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']

function getPrayerKey(date) {
  return `mizan_prayers_${dayjs(date).format('YYYY-MM-DD')}`
}

function getTodayPrayers() {
  try {
    const key = getPrayerKey(new Date())
    const data = localStorage.getItem(key)
    return data
      ? JSON.parse(data)
      : { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false }
  } catch {
    return { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false }
  }
}

function computeStreak() {
  try {
    const saved = localStorage.getItem('mizan_streak')
    return saved ? JSON.parse(saved) : { current: 0, best: 0, lastDate: null }
  } catch {
    return { current: 0, best: 0, lastDate: null }
  }
}

function recalcStreak() {
  let current = 0
  const today = dayjs()

  for (let i = 0; i < 365; i++) {
    const d = today.subtract(i, 'day')
    const key = `mizan_prayers_${d.format('YYYY-MM-DD')}`
    try {
      const data = localStorage.getItem(key)
      if (!data) break
      const prayers = JSON.parse(data)
      const allDone = FARD_PRAYERS.every((p) => prayers[p])
      if (allDone) {
        current++
      } else {
        break
      }
    } catch {
      break
    }
  }

  const saved = localStorage.getItem('mizan_streak')
  const prev = saved ? JSON.parse(saved) : { current: 0, best: 0 }
  const best = Math.max(prev.best || 0, current)
  const streak = { current, best, lastDate: today.format('YYYY-MM-DD') }
  localStorage.setItem('mizan_streak', JSON.stringify(streak))
  return streak
}

export function useStreak() {
  const [prayers, setPrayersState] = useState(getTodayPrayers)
  const [streak, setStreakState] = useState(computeStreak)

  const togglePrayer = useCallback((prayerKey) => {
    const key = getPrayerKey(new Date())
    setPrayersState((prev) => {
      const updated = { ...prev, [prayerKey]: !prev[prayerKey] }
      localStorage.setItem(key, JSON.stringify(updated))
      const newStreak = recalcStreak()
      setStreakState(newStreak)
      return updated
    })
  }, [])

  const getWeekHeatmap = useCallback(() => {
    const today = dayjs()
    return Array.from({ length: 7 }, (_, i) => {
      const d = today.subtract(6 - i, 'day')
      const key = `mizan_prayers_${d.format('YYYY-MM-DD')}`
      try {
        const data = localStorage.getItem(key)
        if (!data) return { date: d, count: 0 }
        const p = JSON.parse(data)
        const count = FARD_PRAYERS.filter((k) => p[k]).length
        return { date: d, count }
      } catch {
        return { date: d, count: 0 }
      }
    })
  }, [])

  const prayedCount = FARD_PRAYERS.filter((p) => prayers[p]).length

  return {
    prayers,
    togglePrayer,
    streak,
    prayedCount,
    getWeekHeatmap,
    fardPrayers: FARD_PRAYERS,
  }
}

export default useStreak
