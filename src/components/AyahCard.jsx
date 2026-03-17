import React from 'react'

export default function AyahCard({ ayah, large = false }) {
  if (!ayah) return null

  return (
    <div className="space-y-4">
      <p
        className="font-arabic text-gold leading-loose text-right"
        style={{ fontSize: large ? '1.35rem' : '1.1rem', direction: 'rtl' }}
      >
        {ayah.arabic}
      </p>
      {large && (
        <p className="font-body text-sm italic text-[#7A7A8A] leading-relaxed text-center">
          {ayah.transliteration}
        </p>
      )}
      <p className="font-body text-sm text-[#F0EAD6] leading-relaxed text-center">
        {ayah.translation}
      </p>
      <p className="font-body text-xs text-[#7A7A8A] text-right">
        — {ayah.surah}, {ayah.surahNumber}:{ayah.ayahNumber}
      </p>
    </div>
  )
}
