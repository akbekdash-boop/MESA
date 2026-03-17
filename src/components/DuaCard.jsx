import React from 'react'

export default function DuaCard({ dua, large = false }) {
  if (!dua) return null

  return (
    <div className="space-y-4 text-center">
      <p
        className="font-arabic text-gold leading-loose"
        style={{ fontSize: large ? '1.4rem' : '1.1rem', direction: 'rtl', textAlign: 'right' }}
      >
        {dua.arabic}
      </p>
      {large && (
        <p className="font-body text-sm italic text-[#7A7A8A] leading-relaxed">
          {dua.transliteration}
        </p>
      )}
      <p className="font-body text-sm text-[#F0EAD6] leading-relaxed">
        {dua.translation}
      </p>
      <p className="font-body text-xs text-[#7A7A8A]">
        {dua.source}
      </p>
    </div>
  )
}
