import React, { createContext, useContext, useState } from 'react'

const DEMO_USER = {
  name: 'Sara',
  tier: 'Sadiq',
  points: 387,
  transactions: [
    { date: '10 Mar', description: 'Taouk + Lebanese Beer', pts: 14 },
    { date: '6 Mar', description: 'Lebanese Bowl + Lemonade', pts: 20 },
    { date: '2 Mar', description: 'Fatayer Spinach + Hummus', pts: 16 },
    { date: '26 Feb', description: 'Zaatar Manaeesh redeemed', pts: -100 },
    { date: '22 Feb', description: 'Mixed Grill + Wine', pts: 16 },
  ],
  upcomingReservation: { date: '16 Mar', time: '19:30', party: 2 },
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('home')
  const [showWelcome, setShowWelcome] = useState(false)

  const login = (userData) => {
    setUser(userData || DEMO_USER)
    setIsLoggedIn(true)
    setActiveTab('home')
  }

  const loginAsDemo = () => {
    setUser(DEMO_USER)
    setIsLoggedIn(true)
    setActiveTab('home')
  }

  const signUp = (name, phone, email, birthday) => {
    const newUser = {
      name,
      phone,
      email,
      birthday,
      tier: 'Dayf',
      points: 50,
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
  }

  const cancelReservation = () => {
    setUser(prev => ({ ...prev, upcomingReservation: null }))
  }

  const addReservation = (reservation) => {
    setUser(prev => ({ ...prev, upcomingReservation: reservation }))
  }

  const redeemReward = (reward) => {
    if (user.points < reward.pts) return
    setUser(prev => ({
      ...prev,
      points: prev.points - reward.pts,
      transactions: [
        { date: 'Today', description: `${reward.name} redeemed`, pts: -reward.pts },
        ...prev.transactions,
      ].slice(0, 10),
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
      login,
      loginAsDemo,
      signUp,
      logout,
      cancelReservation,
      addReservation,
      redeemReward,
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
