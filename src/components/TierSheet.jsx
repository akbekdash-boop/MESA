import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

const TIER_CARDS = [
  {
    name: 'Guest',
    tagline: 'Welcome to the table',
    howToReach: 'Entry level — no requirement',
    earnRate: '1 pt per €1 spent',
    benefits: [
      '50 pts welcome gift on sign-up',
      'Access to the full reward catalogue',
      'Birthday surprise — free dessert',
      'Early access to Mesa Card bundles',
      'Challenges and bonus point events',
    ],
  },
  {
    name: 'Friend',
    tagline: 'A familiar face',
    howToReach: '500 pts or 15 visits',
    earnRate: '1.5 pts per €1 spent',
    benefits: [
      'Everything in Guest',
      '1.5× points on every order',
      'Double points days via WhatsApp',
      'Free dessert on your birthday',
      'Priority reservations at peak times',
      'Exclusive challenge rewards',
    ],
  },
  {
    name: 'Family',
    tagline: "You're part of the kitchen now",
    howToReach: '1500 pts or 40 visits',
    earnRate: '2 pts per €1 spent',
    benefits: [
      'Everything in Friend',
      '2× points on every order',
      'Free meal on your birthday (up to €20)',
      "Chef's table priority booking",
      'Monthly surprise from the kitchen',
      'Invited to new dish tastings',
    ],
  },
]

const TIER_COLORS = {
  Guest:  { badge: 'bg-gray-200 text-gray-600', border: 'border-gray-200', active: 'border-mesa-coral' },
  Friend: { badge: 'bg-mesa-teal text-white',   border: 'border-mesa-teal', active: 'border-mesa-coral' },
  Family: { badge: 'bg-mesa-gold text-white',   border: 'border-mesa-gold', active: 'border-mesa-coral' },
}

export default function TierSheet({ onClose }) {
  const { user } = useApp()
  const [activeIdx, setActiveIdx] = useState(0)

  // Touch swipe
  let touchStartX = null
  const handleTouchStart = (e) => { touchStartX = e.touches[0].clientX }
  const handleTouchEnd = (e) => {
    if (touchStartX === null) return
    const delta = e.changedTouches[0].clientX - touchStartX
    if (delta < -50 && activeIdx < TIER_CARDS.length - 1) setActiveIdx(i => i + 1)
    if (delta > 50 && activeIdx > 0) setActiveIdx(i => i - 1)
    touchStartX = null
  }

  const card = TIER_CARDS[activeIdx]
  const isCurrentTier = card.name === user.tier
  const colors = TIER_COLORS[card.name]

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          background: '#FDF0E6',
          borderRadius: '24px 24px 0 0',
          padding: '20px 20px 32px',
          transition: 'transform 0.3s ease',
          maxHeight: '85vh',
          overflowY: 'auto',
        }}
        onClick={e => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Handle */}
        <div style={{ width: 40, height: 4, background: '#C4B5A5', borderRadius: 2, margin: '0 auto 20px' }} />

        {/* Title + close */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-playfair font-semibold text-xl text-mesa-navy">Your rewards</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 font-dm font-semibold active:scale-90">✕</button>
        </div>

        {/* Card */}
        <div className={`bg-white rounded-2xl p-5 border-2 relative ${isCurrentTier ? colors.active : colors.border}`}>
          {isCurrentTier && (
            <span className="absolute top-3 right-3 bg-mesa-coral text-white text-xs font-dm font-semibold px-2.5 py-1 rounded-full">Your tier</span>
          )}

          <div className="flex items-center gap-2 mb-1">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-dm font-semibold ${colors.badge}`}>
              {card.name}
            </span>
          </div>
          <p className="font-playfair italic text-mesa-navy text-lg">{card.tagline}</p>

          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-dm text-xs text-gray-400 uppercase tracking-widest w-24 flex-shrink-0">How to reach</span>
              <span className="font-dm text-sm text-mesa-navy">{card.howToReach}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-dm text-xs text-gray-400 uppercase tracking-widest w-24 flex-shrink-0">Earn rate</span>
              <span className="font-dm text-sm font-semibold text-mesa-coral">{card.earnRate}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="font-dm text-xs text-gray-400 uppercase tracking-widest mb-3">Benefits</p>
            <ul className="space-y-2">
              {card.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-mesa-teal text-sm mt-0.5 flex-shrink-0">✓</span>
                  <span className="font-dm text-sm text-mesa-navy">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dot indicators + arrows */}
        <div className="flex items-center justify-center gap-4 mt-5">
          <button
            onClick={() => setActiveIdx(i => Math.max(0, i - 1))}
            disabled={activeIdx === 0}
            className={`w-8 h-8 rounded-full flex items-center justify-center font-dm font-semibold transition-all ${activeIdx === 0 ? 'text-gray-300' : 'text-mesa-navy active:scale-90'}`}
          >
            ‹
          </button>
          <div className="flex gap-2">
            {TIER_CARDS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`rounded-full transition-all ${i === activeIdx ? 'w-5 h-2 bg-mesa-coral' : 'w-2 h-2 bg-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setActiveIdx(i => Math.min(TIER_CARDS.length - 1, i + 1))}
            disabled={activeIdx === TIER_CARDS.length - 1}
            className={`w-8 h-8 rounded-full flex items-center justify-center font-dm font-semibold transition-all ${activeIdx === TIER_CARDS.length - 1 ? 'text-gray-300' : 'text-mesa-navy active:scale-90'}`}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  )
}
