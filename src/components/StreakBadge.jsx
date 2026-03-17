import React from 'react'

export default function StreakBadge({ current, best, compact = false }) {
  if (compact) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="text-sm">🔥</span>
        <span className="text-sm font-body font-medium text-gold">
          {current} day{current !== 1 ? 's' : ''}
        </span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-1.5">
        <span className="text-base">🔥</span>
        <div>
          <p className="text-xs text-[#7A7A8A] font-body">Current</p>
          <p className="text-sm font-body font-semibold text-gold">{current} days</p>
        </div>
      </div>
      <div className="w-px h-8 bg-[rgba(201,168,76,0.2)]" />
      <div className="flex items-center gap-1.5">
        <span className="text-base">⭐</span>
        <div>
          <p className="text-xs text-[#7A7A8A] font-body">Best</p>
          <p className="text-sm font-body font-semibold text-[#F0EAD6]">{best} days</p>
        </div>
      </div>
    </div>
  )
}
