import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  {
    path: '/',
    label: 'Home',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" fill={active ? 'rgba(201,168,76,0.15)' : 'none'} />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    path: '/prayers',
    label: 'Prayers',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" fill={active ? 'rgba(201,168,76,0.15)' : 'none'} />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    path: '/quran',
    label: 'Quran',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" fill={active ? 'rgba(201,168,76,0.15)' : 'none'} />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" fill={active ? 'rgba(201,168,76,0.15)' : 'none'} />
        <path d="M9 7h6M9 11h4" />
      </svg>
    ),
  },
  {
    path: '/dua',
    label: 'Dua',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" fill={active ? 'rgba(201,168,76,0.15)' : 'none'} />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.5" />
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.5" />
      </svg>
    ),
  },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="flex-shrink-0 bg-surface border-t border-[rgba(201,168,76,0.12)] safe-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {NAV_ITEMS.map(({ path, label, icon }) => {
          const active = location.pathname === path
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all active:scale-95"
            >
              <span className={active ? 'text-gold' : 'text-[#7A7A8A]'}>
                {icon(active)}
              </span>
              <span
                className={`text-[10px] font-body font-medium transition-colors ${
                  active ? 'text-gold' : 'text-[#7A7A8A]'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
