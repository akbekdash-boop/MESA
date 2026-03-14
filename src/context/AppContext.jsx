import React, { createContext, useContext, useState } from 'react'

const INITIAL_USER = {
  name: 'Sara',
  userId: 'sara_001',
  tier: 'Friend',
  points: 387,
  visits: 6,
  mesaCards: [
    { id: 'sandwich', name: '10 × Any Sandwich', total: 10, remaining: 7, price: 82 },
  ],
  challengeProgress: {
    'hat-trick': { progress: 2, status: 'in_progress' },
  },
  transactions: [
    { date: '10 Mar', description: 'Taouk + Lebanese Beer',    pts: 14  },
    { date: '6 Mar',  description: 'Lebanese Bowl + Lemonade', pts: 20  },
    { date: '2 Mar',  description: 'Fatayer Spinach + Hummus', pts: 16  },
    { date: '26 Feb', description: 'Zaatar Manaeesh redeemed', pts: -100 },
    { date: '22 Feb', description: 'Mixed Grill + Wine',       pts: 16  },
  ],
  upcomingReservation: { date: '16 Mar', time: '19:30', party: 2 },
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('home')
  const [showWelcome, setShowWelcome] = useState(false)

  // Bottom sheet state — rendered at App frame level (position:absolute)
  const [currentSheet, setCurrentSheet] = useState(null) // 'qr' | 'tiers' | 'mesaCard'
  const [sheetData, setSheetData] = useState(null)

  const openSheet = (name, data = null) => {
    setCurrentSheet(name)
    setSheetData(data)
  }
  const closeSheet = () => {
    setCurrentSheet(null)
    setSheetData(null)
  }

  const login = (userData) => {
    setUser(userData || INITIAL_USER)
    setIsLoggedIn(true)
    setActiveTab('home')
  }

  const loginAsDemo = () => {
    setUser(INITIAL_USER)
    setIsLoggedIn(true)
    setActiveTab('home')
  }

  const signUp = (name, phone, email, birthday) => {
    const newUser = {
      name,
      userId: `user_${Date.now()}`,
      phone,
      email,
      birthday,
      tier: 'Guest',
      points: 50,
      visits: 0,
      mesaCards: [],
      challengeProgress: {},
      transactions: [
        { date: 'Today', description: 'Welcome gift', pts: 50 },
      ],
      upcomingReservation: null,
    }
    setUser(newUser)
    setIsLoggedIn(true)
    setShowWelcome(true)
  }

  const logout = () => {
    setUser(null)
    setIsLoggedIn(false)
    setActiveTab('home')
    setShowWelcome(false)
    setCurrentSheet(null)
    setSheetData(null)
  }

  const cancelReservation = () => {
    setUser(prev => ({ ...prev, upcomingReservation: null }))
  }

  const addReservation = (reservation) => {
    setUser(prev => ({ ...prev, upcomingReservation: reservation }))
  }

  const redeemReward = (reward) => {
    if (!user || user.points < reward.pts) return
    setUser(prev => ({
      ...prev,
      points: prev.points - reward.pts,
      transactions: [
        { date: 'Today', description: `${reward.name} redeemed`, pts: -reward.pts },
        ...prev.transactions,
      ].slice(0, 20),
    }))
  }

  const buyMesaCard = (cardDef) => {
    setUser(prev => {
      const existing = prev.mesaCards.find(c => c.id === cardDef.id)
      if (existing) {
        return {
          ...prev,
          mesaCards: prev.mesaCards.map(c =>
            c.id === cardDef.id
              ? { ...c, total: c.total + 10, remaining: c.remaining + 10 }
              : c
          ),
        }
      }
      return {
        ...prev,
        mesaCards: [
          ...prev.mesaCards,
          { id: cardDef.id, name: cardDef.name, total: 10, remaining: 10, price: cardDef.price },
        ],
      }
    })
  }

  const useMesaCard = (cardId) => {
    setUser(prev => ({
      ...prev,
      mesaCards: prev.mesaCards.map(c =>
        c.id === cardId ? { ...c, remaining: Math.max(0, c.remaining - 1) } : c
      ),
    }))
  }

  return (
    <AppContext.Provider value={{
      isLoggedIn,
      user,
      activeTab,
      setActiveTab,
      showWelcome,
      setShowWelcome,
      currentSheet,
      sheetData,
      openSheet,
      closeSheet,
      login,
      loginAsDemo,
      signUp,
      logout,
      cancelReservation,
      addReservation,
      redeemReward,
      buyMesaCard,
      useMesaCard,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
