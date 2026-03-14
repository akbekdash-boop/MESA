import React, { useState, useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'

function CountUp({ target, duration = 1200 }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const steps = 60
    const increment = target / steps
    const interval = duration / steps
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, interval)
    return () => clearInterval(timer)
  }, [target, duration])
  return <span>{count}</span>
}

function WelcomeScreen({ name, onContinue }) {
  return (
    <div className="page-enter flex flex-col items-center justify-center min-h-full px-6 text-center py-16">
      <div className="mb-8">
        <div className="w-24 h-24 rounded-full bg-mesa-navy flex items-center justify-center mx-auto mb-6 shadow-mesa-lg">
          <span className="font-playfair italic text-white text-3xl">م</span>
        </div>
        <h1 className="font-playfair italic text-4xl text-mesa-navy">Ahlan, {name}!</h1>
        <p className="font-dm text-gray-500 mt-3 text-base leading-relaxed">
          You've joined the Tawlet family.<br />The Bey Cook is delighted.
        </p>
      </div>
      <div className="bg-mesa-navy rounded-3xl p-6 w-full max-w-xs mb-8 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-white/5" />
        <p className="font-dm text-white/60 text-sm">Welcome gift</p>
        <p className="font-playfair font-bold text-6xl text-white mt-1">
          <CountUp target={50} />
        </p>
        <p className="font-dm text-white/70 text-sm mt-1">Tawlet Points</p>
      </div>
      <p className="font-dm text-gray-500 text-sm mb-8">
        You've been gifted 50 Tawlet Points to get you started
      </p>
      <button
        onClick={onContinue}
        className="w-full max-w-xs py-4 bg-mesa-coral text-white rounded-2xl font-dm font-semibold text-base active:scale-95"
      >
        Go to my rewards →
      </button>
    </div>
  )
}

function LoginForm({ onLogin, onSwitch }) {
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { loginAsDemo } = useApp()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!phone || !password) {
      setError('Please fill in all fields')
      return
    }
    loginAsDemo()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 page-enter">
      <div>
        <label className="block font-dm text-sm font-medium text-mesa-navy mb-1.5">Phone number</label>
        <input
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="+351 XXX XXX XXX"
          className="w-full bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy placeholder-gray-400 shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30"
        />
      </div>
      <div>
        <label className="block font-dm text-sm font-medium text-mesa-navy mb-1.5">Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy placeholder-gray-400 shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30"
        />
      </div>
      {error && <p className="font-dm text-xs text-red-500">{error}</p>}
      <button type="submit" className="w-full py-4 bg-mesa-navy text-mesa-cream rounded-2xl font-dm font-semibold text-base active:scale-95 mt-1">
        Log in
      </button>
      <div className="relative flex items-center">
        <div className="flex-1 border-t border-gray-200" />
        <span className="mx-3 font-dm text-xs text-gray-400">or</span>
        <div className="flex-1 border-t border-gray-200" />
      </div>
      <button
        type="button"
        onClick={loginAsDemo}
        className="w-full py-4 bg-white text-mesa-navy rounded-2xl font-dm font-semibold text-base border-2 border-gray-200 active:scale-95 flex items-center justify-center gap-2"
      >
        <span>G</span> Continue with Google
      </button>
      <p className="font-dm text-xs text-gray-400 text-center mt-2">
        Demo: tap Log in or Google to enter as Sara
      </p>
    </form>
  )
}

function SignUpForm({ onSignUp }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [birthMonth, setBirthMonth] = useState('')
  const [birthYear, setBirthYear] = useState('')
  const [whatsapp, setWhatsapp] = useState(true)
  const [error, setError] = useState('')

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 80 }, (_, i) => currentYear - 18 - i)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!firstName || !lastName || !phone || !password) {
      setError('Please fill in all required fields')
      return
    }
    onSignUp(firstName, phone, email, `${birthMonth} ${birthYear}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 page-enter">
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block font-dm text-sm font-medium text-mesa-navy mb-1.5">First name</label>
          <input
            type="text"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            placeholder="Leila"
            className="w-full bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy placeholder-gray-400 shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30"
          />
        </div>
        <div className="flex-1">
          <label className="block font-dm text-sm font-medium text-mesa-navy mb-1.5">Last name</label>
          <input
            type="text"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            placeholder="Khalil"
            className="w-full bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy placeholder-gray-400 shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30"
          />
        </div>
      </div>
      <div>
        <label className="block font-dm text-sm font-medium text-mesa-navy mb-1.5">Phone number</label>
        <input
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="+351 XXX XXX XXX"
          className="w-full bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy placeholder-gray-400 shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30"
        />
      </div>
      <div>
        <label className="block font-dm text-sm font-medium text-mesa-navy mb-1.5">
          Email <span className="font-normal text-gray-400">(for order receipts — optional)</span>
        </label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="leila@example.com"
          className="w-full bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy placeholder-gray-400 shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30"
        />
      </div>
      <div>
        <label className="block font-dm text-sm font-medium text-mesa-navy mb-1.5">Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy placeholder-gray-400 shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30"
        />
      </div>
      <div>
        <label className="block font-dm text-sm font-medium text-mesa-navy mb-1.5">Birthday</label>
        <div className="flex gap-2">
          <select
            value={birthMonth}
            onChange={e => setBirthMonth(e.target.value)}
            className="flex-1 bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30 appearance-none"
          >
            <option value="">Month</option>
            {months.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <select
            value={birthYear}
            onChange={e => setBirthYear(e.target.value)}
            className="flex-1 bg-white rounded-2xl px-4 py-3.5 font-dm text-sm text-mesa-navy shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30 appearance-none"
          >
            <option value="">Year</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <p className="font-dm text-xs text-gray-400 mt-1">We'll surprise you on your birthday 🎂</p>
      </div>
      {/* WhatsApp toggle */}
      <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3.5 shadow-mesa">
        <div>
          <p className="font-dm text-sm font-medium text-mesa-navy">WhatsApp updates from Mesa</p>
          <p className="font-dm text-xs text-gray-400 mt-0.5">Reservations, offers & news</p>
        </div>
        <button
          type="button"
          onClick={() => setWhatsapp(!whatsapp)}
          className={`relative w-12 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${whatsapp ? 'bg-mesa-teal' : 'bg-gray-300'}`}
        >
          <span
            className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${whatsapp ? 'translate-x-6' : 'translate-x-0.5'}`}
          />
        </button>
      </div>
      {error && <p className="font-dm text-xs text-red-500">{error}</p>}
      <button
        type="submit"
        className="w-full py-4 bg-mesa-coral text-white rounded-2xl font-dm font-semibold text-base active:scale-95"
      >
        Create my account
      </button>
    </form>
  )
}

export default function Account() {
  const { isLoggedIn, user, signUp, logout, setActiveTab, showWelcome, setShowWelcome } = useApp()
  const [activeForm, setActiveForm] = useState('login')

  if (showWelcome && user) {
    return (
      <WelcomeScreen
        name={user.name}
        onContinue={() => {
          setShowWelcome(false)
          setActiveTab('home')
        }}
      />
    )
  }

  if (isLoggedIn && user) {
    return (
      <div className="page-enter px-5 pt-6 pb-6">
        {/* Profile header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-mesa-navy flex items-center justify-center flex-shrink-0">
            <span className="font-playfair italic text-white text-2xl">{user.name.charAt(0)}</span>
          </div>
          <div>
            <h1 className="font-playfair font-semibold text-2xl text-mesa-navy">{user.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-dm font-semibold ${
                user.tier === 'Family' ? 'bg-mesa-gold text-white' :
                user.tier === 'Friend' ? 'bg-mesa-teal text-white' :
                'bg-gray-200 text-gray-600'
              }`}>
                {user.tier === 'Family' && '✦ '}
                {user.tier === 'Friend' && '◈ '}
                {user.tier === 'Guest' && '○ '}
                {user.tier}
              </span>
              <span className="font-dm text-sm text-gray-500">{user.points} pts</span>
            </div>
          </div>
        </div>

        {/* Account info cards */}
        <div className="space-y-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-mesa">
            <p className="font-dm text-xs text-gray-400 uppercase tracking-widest mb-3">Account</p>
            <div className="space-y-3">
              {user.phone && (
                <div className="flex items-center justify-between">
                  <span className="font-dm text-sm text-gray-500">Phone</span>
                  <span className="font-dm text-sm font-medium text-mesa-navy">{user.phone}</span>
                </div>
              )}
              {user.email && (
                <div className="flex items-center justify-between">
                  <span className="font-dm text-sm text-gray-500">Email</span>
                  <span className="font-dm text-sm font-medium text-mesa-navy">{user.email}</span>
                </div>
              )}
              {user.birthday && (
                <div className="flex items-center justify-between">
                  <span className="font-dm text-sm text-gray-500">Birthday</span>
                  <span className="font-dm text-sm font-medium text-mesa-navy">{user.birthday}</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-mesa">
            <p className="font-dm text-xs text-gray-400 uppercase tracking-widest mb-3">Loyalty</p>
            <div className="flex items-center justify-between mb-3">
              <span className="font-dm text-sm text-gray-500">Tawlet Points</span>
              <span className="font-playfair font-bold text-xl text-mesa-navy">{user.points}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-dm text-sm text-gray-500">Current tier</span>
              <span className="font-dm text-sm font-semibold text-mesa-navy">{user.tier || 'Guest'}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-mesa">
            <p className="font-dm text-xs text-gray-400 uppercase tracking-widest mb-3">Preferences</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-dm text-sm text-mesa-navy font-medium">WhatsApp updates</p>
                <p className="font-dm text-xs text-gray-400">Reservations, offers & news</p>
              </div>
              <div className="w-10 h-5 rounded-full bg-mesa-teal relative">
                <span className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow" />
              </div>
            </div>
          </div>
        </div>

        {/* About section */}
        <div className="bg-mesa-navy rounded-2xl p-5 mb-6">
          <p className="font-playfair italic text-white text-base mb-1">Mesa by The Bey Cook</p>
          <p className="font-dm text-white/60 text-xs leading-relaxed">
            Lebanese kitchen in Cascais, Portugal. Warm, generous, cooked with love. Tawlet — table — is where stories are shared.
          </p>
        </div>

        {/* Sign out */}
        <button
          onClick={logout}
          className="w-full py-3.5 rounded-2xl border-2 border-gray-200 font-dm font-semibold text-gray-500 active:scale-95"
        >
          Sign out
        </button>
      </div>
    )
  }

  // Not logged in — show auth forms
  return (
    <div className="page-enter px-5 pt-6 pb-6">
      {/* Branding */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-full bg-mesa-navy flex items-center justify-center mx-auto mb-4">
          <span className="font-playfair italic text-white text-2xl">م</span>
        </div>
        <h1 className="font-playfair italic text-2xl text-mesa-navy">Mesa by The Bey Cook</h1>
        <p className="font-dm text-sm text-gray-500 mt-1">Cascais, Portugal</p>
      </div>

      {/* Tab switcher */}
      <div className="flex bg-white rounded-2xl p-1 shadow-mesa mb-6">
        <button
          onClick={() => setActiveForm('login')}
          className={`flex-1 py-2.5 rounded-xl font-dm font-semibold text-sm transition-all ${
            activeForm === 'login'
              ? 'bg-mesa-navy text-mesa-cream shadow-mesa'
              : 'text-gray-400'
          }`}
        >
          Log in
        </button>
        <button
          onClick={() => setActiveForm('signup')}
          className={`flex-1 py-2.5 rounded-xl font-dm font-semibold text-sm transition-all ${
            activeForm === 'signup'
              ? 'bg-mesa-coral text-white shadow-mesa-card'
              : 'text-gray-400'
          }`}
        >
          Sign up
        </button>
      </div>

      {/* Forms */}
      {activeForm === 'login' ? (
        <LoginForm onSwitch={() => setActiveForm('signup')} />
      ) : (
        <SignUpForm onSignUp={signUp} />
      )}
    </div>
  )
}
