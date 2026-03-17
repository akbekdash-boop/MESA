import React from 'react'
import dayjs from 'dayjs'

export default function PrayerCard({ prayer, prayed, onToggle, isNext, isNearPrayer }) {
  const timeStr = prayer.time ? dayjs(prayer.time).format('h:mm A') : '--:--'
  const isCurrent = isNext

  return (
    <div
      className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all ${
        isCurrent
          ? 'bg-[rgba(201,168,76,0.08)] border-l-2 border-gold'
          : 'border-l-2 border-transparent'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="text-right min-w-[70px]">
          <p className="font-arabic text-sm text-gold leading-tight" style={{ direction: 'rtl' }}>
            {prayer.ar}
          </p>
          <p className="font-body text-xs text-[#7A7A8A] mt-0.5">{prayer.en}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <p className={`font-body text-sm font-medium tabular-nums ${isCurrent ? 'text-gold' : 'text-[#F0EAD6]'}`}>
          {timeStr}
        </p>
        {prayer.fard ? (
          <button
            onClick={() => onToggle(prayer.key)}
            className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all active:scale-90"
            style={{
              borderColor: prayed ? '#C9A84C' : 'rgba(201,168,76,0.3)',
              backgroundColor: prayed ? 'rgba(201,168,76,0.2)' : 'transparent',
            }}
          >
            {prayed && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="#C9A84C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        ) : (
          <div className="w-7 h-7 flex items-center justify-center">
            <span className="text-[#7A7A8A] text-lg leading-none">—</span>
          </div>
        )}
      </div>
    </div>
  )
}
