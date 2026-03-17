import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomeScreen from './screens/HomeScreen'
import PrayerScreen from './screens/PrayerScreen'
import QuranScreen from './screens/QuranScreen'
import DuaScreen from './screens/DuaScreen'
import BottomNav from './components/BottomNav'

function AppShell() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-0 sm:p-6">
      <div
        className="relative w-full sm:max-w-[420px] sm:h-[900px] bg-bg overflow-hidden flex flex-col sm:rounded-[40px] sm:shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        style={{ height: 'var(--app-height, 100vh)' }}
      >
        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto bg-bg">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/prayers" element={<PrayerScreen />} />
            <Route path="/quran" element={<QuranScreen />} />
            <Route path="/dua" element={<DuaScreen />} />
          </Routes>
        </main>

        {/* Bottom navigation */}
        <BottomNav />
      </div>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    const setHeight = () => {
      document.documentElement.style.setProperty('--app-height', `${window.innerHeight}px`)
    }
    setHeight()
    window.addEventListener('resize', setHeight)
    return () => window.removeEventListener('resize', setHeight)
  }, [])

  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
