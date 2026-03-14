import React from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { useApp } from '../context/AppContext'
import { TIERS } from '../data/rewards'

export default function QRSheet({ onClose }) {
  const { user } = useApp()
  const tierDef = TIERS.find(t => t.name === user.tier) || TIERS[0]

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
          transform: 'translateY(0)',
          transition: 'transform 0.3s ease',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div style={{ width: 40, height: 4, background: '#C4B5A5', borderRadius: 2, margin: '0 auto 20px' }} />

        {/* Title row */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-playfair font-semibold text-xl text-mesa-navy">Earn points</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 font-dm font-semibold active:scale-90"
          >
            ✕
          </button>
        </div>

        {/* QR code */}
        <div className="flex flex-col items-center gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-mesa">
            <QRCodeSVG
              value={`MESA:${user.userId}:${Date.now()}`}
              size={220}
              fgColor="#1B2F6E"
              bgColor="#FDF0E6"
              level="M"
            />
          </div>

          {/* User info below QR */}
          <div className="text-center">
            <p className="font-playfair italic text-xl text-mesa-navy">{user.name}</p>
            <div className="flex items-center justify-center gap-2 mt-1.5">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-dm font-semibold ${tierDef.badgeColor}`}>
                {user.tier}
              </span>
              <span className="font-dm text-sm text-gray-500">{user.points} pts</span>
            </div>
          </div>

          <p className="font-dm text-sm text-gray-500 text-center max-w-[260px]">
            Show this to staff to earn your points
          </p>
        </div>
      </div>
    </div>
  )
}
