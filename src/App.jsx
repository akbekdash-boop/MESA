import React, { useEffect } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import BottomTabBar from './components/BottomTabBar'
import HomeLoyalty from './pages/HomeLoyalty'
import MenuDiscovery from './pages/MenuDiscovery'
import Reservations from './pages/Reservations'
import Account from './pages/Account'
import Admin from './pages/Admin'
import QRSheet from './components/QRSheet'
import TierSheet from './components/TierSheet'
import MesaCardSheet from './components/MesaCardSheet'

function AppShell() {
  const { activeTab, isLoggedIn, setActiveTab, currentSheet, sheetData, closeSheet } = useApp()

  // Redirect unauthenticated users away from protected tabs
  useEffect(() => {
    if (!isLoggedIn && (activeTab === 'home' || activeTab === 'reserve')) {
      setActiveTab('account')
    }
  }, [isLoggedIn, activeTab])

  const renderPage = () => {
    if (!isLoggedIn) {
      return <Account key="account" />
    }
    switch (activeTab) {
      case 'home':    return <HomeLoyalty key="home" />
      case 'menu':    return <MenuDiscovery key="menu" />
      case 'reserve': return <Reservations key="reserve" />
      case 'account': return <Account key="account" />
      default:        return <HomeLoyalty key="home" />
    }
  }

  return (
    <div className="min-h-screen bg-mesa-navy flex items-center justify-center p-0 sm:p-6">
      <div
        className="relative w-full sm:max-w-[430px] sm:h-[900px] bg-mesa-cream overflow-hidden flex flex-col sm:rounded-[40px] sm:shadow-[0_24px_80px_rgba(0,0,0,0.4)]"
        style={{ height: 'var(--app-height, 100vh)' }}
      >
        {/* Status bar */}
        <div className="flex-shrink-0 h-10 bg-mesa-cream flex items-center justify-between px-6 sm:rounded-t-[40px]">
          <span className="font-dm text-xs text-mesa-navy/50 font-medium">9:41</span>
          <div className="flex items-center gap-1.5">
            <span className="font-dm text-xs text-mesa-navy/50">●●●</span>
            <span className="font-dm text-xs text-mesa-navy/50">WiFi</span>
            <span className="font-dm text-xs text-mesa-navy/50">100%</span>
          </div>
        </div>

        {/* Page content — scrollable */}
        <main className="flex-1 overflow-y-auto bg-mesa-cream">
          {renderPage()}
        </main>

        {/* Bottom tab bar */}
        {isLoggedIn && <BottomTabBar />}

        {/* Bottom sheets — position:absolute, contained within phone frame */}
        {currentSheet === 'qr' && <QRSheet onClose={closeSheet} />}
        {currentSheet === 'tiers' && <TierSheet onClose={closeSheet} />}
        {currentSheet === 'mesaCard' && <MesaCardSheet onClose={closeSheet} />}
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

  // Admin panel at /admin — rendered outside customer AppProvider
  if (window.location.pathname === '/admin') {
    return <Admin />
  }

  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}
