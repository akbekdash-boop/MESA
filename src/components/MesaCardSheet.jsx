import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function MesaCardSheet({ onClose }) {
  const { sheetData: card, useMesaCard, closeSheet } = useApp()
  const [confirming, setConfirming] = useState(false)

  if (!card) return null

  const handleConfirmUse = () => {
    useMesaCard(card.id)
    closeSheet()
  }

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
          padding: '20px 20px 36px',
          transition: 'transform 0.3s ease',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div style={{ width: 40, height: 4, background: '#C4B5A5', borderRadius: 2, margin: '0 auto 20px' }} />

        {/* Title + close */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-playfair font-semibold text-xl text-mesa-navy">Use a card</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-500 font-dm font-semibold active:scale-90">✕</button>
        </div>

        {/* Card info */}
        <div className="bg-white rounded-2xl p-4 shadow-mesa mb-4">
          <p className="font-playfair font-semibold text-mesa-navy text-lg">{card.name}</p>
          <p className="font-dm text-sm text-gray-500 mt-1">{card.remaining} of {card.total} uses remaining</p>
        </div>

        {/* QR placeholder */}
        <div
          className="rounded-2xl flex flex-col items-center justify-center py-10 mb-5"
          style={{
            background: '#FDF0E6',
            border: '2px dashed #E8593C',
          }}
        >
          <p className="font-playfair italic text-mesa-navy text-lg">Show this to staff</p>
          <p className="font-dm text-xs text-gray-400 mt-2">{card.name}</p>
        </div>

        {/* Action */}
        {confirming ? (
          <div>
            <p className="font-dm text-sm text-mesa-navy text-center mb-4 font-medium">
              Are you sure? You have <span className="text-mesa-coral font-semibold">{card.remaining} uses</span> remaining.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirming(false)}
                className="flex-1 py-3.5 rounded-2xl border-2 border-gray-200 font-dm font-semibold text-gray-600 active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmUse}
                className="flex-1 py-3.5 rounded-2xl bg-mesa-coral text-white font-dm font-semibold active:scale-95"
              >
                Yes, use 1
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setConfirming(true)}
            disabled={card.remaining <= 0}
            className="w-full py-4 bg-mesa-navy text-mesa-cream rounded-2xl font-dm font-semibold text-base active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            −1 use
          </button>
        )}
      </div>
    </div>
  )
}
