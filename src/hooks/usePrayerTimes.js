import { useState, useEffect, useCallback } from 'react'
import { Coordinates, CalculationMethod, PrayerTimes, SunnahTimes, Prayer } from 'adhan'
import dayjs from 'dayjs'

const DEFAULT_LOCATION = { lat: 21.3891, lng: 39.8579, city: 'Makkah' }

const PRAYER_NAMES = {
  fajr: { en: 'Fajr', ar: 'الفجر' },
  sunrise: { en: 'Sunrise', ar: 'الشروق' },
  dhuhr: { en: 'Dhuhr', ar: 'الظهر' },
  asr: { en: 'Asr', ar: 'العصر' },
  maghrib: { en: 'Maghrib', ar: 'المغرب' },
  isha: { en: 'Isha', ar: 'العشاء' },
}

const FARD_PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']

function calcTimes(lat, lng, date) {
  const coords = new Coordinates(lat, lng)
  const params = CalculationMethod.MuslimWorldLeague()
  return new PrayerTimes(coords, date, params)
}

export function usePrayerTimes() {
  const [location, setLocationState] = useState(() => {
    try {
      const saved = localStorage.getItem('mizan_location')
      return saved ? JSON.parse(saved) : null
    } catch { return null }
  })

  const [prayerTimes, setPrayerTimes] = useState(null)
  const [nextPrayer, setNextPrayer] = useState(null)
  const [countdown, setCountdown] = useState('')
  const [isNearPrayer, setIsNearPrayer] = useState(false)

  const setLocation = useCallback((loc) => {
    setLocationState(loc)
    localStorage.setItem('mizan_location', JSON.stringify(loc))
  }, [])

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocation(DEFAULT_LOCATION)
      return
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords
        let city = 'Your Location'
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
          )
          const data = await res.json()
          city =
            data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            data.address?.county ||
            'Your Location'
        } catch { /* use default city name */ }
        setLocation({ lat, lng, city })
      },
      () => setLocation(DEFAULT_LOCATION)
    )
  }, [setLocation])

  // Calculate prayer times when location changes
  useEffect(() => {
    const loc = location || DEFAULT_LOCATION
    const now = new Date()
    const times = calcTimes(loc.lat, loc.lng, now)
    setPrayerTimes(times)
  }, [location])

  // Update countdown every second
  useEffect(() => {
    if (!prayerTimes) return

    const updateCountdown = () => {
      const now = new Date()
      const loc = location || DEFAULT_LOCATION
      const times = calcTimes(loc.lat, loc.lng, now)

      let next = times.nextPrayer()
      let nextTime

      if (next === Prayer.None) {
        // After Isha, next is Fajr tomorrow
        const tomorrow = dayjs().add(1, 'day').toDate()
        const tomorrowTimes = calcTimes(loc.lat, loc.lng, tomorrow)
        next = 'fajr'
        nextTime = tomorrowTimes.fajr
      } else {
        nextTime = times[next]
      }

      const diffMs = nextTime - now
      const diffMin = Math.floor(diffMs / 60000)
      const hours = Math.floor(diffMin / 60)
      const mins = diffMin % 60

      let countdownStr
      if (hours > 0) {
        countdownStr = `in ${hours}h ${mins}m`
      } else if (mins > 0) {
        countdownStr = `in ${mins}m`
      } else {
        const secs = Math.floor(diffMs / 1000)
        countdownStr = `in ${secs}s`
      }

      setNextPrayer({ key: next, ...PRAYER_NAMES[next] })
      setCountdown(countdownStr)
      setIsNearPrayer(diffMin <= 15)
      setPrayerTimes(times)
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)
    return () => clearInterval(interval)
  }, [prayerTimes, location])

  const getFormattedTimes = useCallback(() => {
    if (!prayerTimes) return []
    return [
      { key: 'fajr', ...PRAYER_NAMES.fajr, time: prayerTimes.fajr, fard: true },
      { key: 'sunrise', ...PRAYER_NAMES.sunrise, time: prayerTimes.sunrise, fard: false },
      { key: 'dhuhr', ...PRAYER_NAMES.dhuhr, time: prayerTimes.dhuhr, fard: true },
      { key: 'asr', ...PRAYER_NAMES.asr, time: prayerTimes.asr, fard: true },
      { key: 'maghrib', ...PRAYER_NAMES.maghrib, time: prayerTimes.maghrib, fard: true },
      { key: 'isha', ...PRAYER_NAMES.isha, time: prayerTimes.isha, fard: true },
    ]
  }, [prayerTimes])

  return {
    location: location || DEFAULT_LOCATION,
    setLocation,
    requestLocation,
    prayerTimes,
    nextPrayer,
    countdown,
    isNearPrayer,
    fardPrayers: FARD_PRAYERS,
    getFormattedTimes,
    PRAYER_NAMES,
  }
}

export default usePrayerTimes
