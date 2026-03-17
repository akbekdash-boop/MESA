'use client'

import { THEME_LIST, type Theme } from '@/lib/themes'

type Props = {
  selected: string
  onChange: (theme: string) => void
}

export default function ThemeFilter({ selected, onChange }: Props) {
  const tabs = [
    { key: 'all', ar: 'الكل', emoji: '✨' },
    ...THEME_LIST.map((t) => ({ key: t.key, ar: t.ar, emoji: t.emoji })),
  ]

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" dir="rtl">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-amiri whitespace-nowrap transition-all duration-200 border ${
            selected === tab.key
              ? 'bg-gold text-night-deep border-gold font-bold'
              : 'bg-transparent text-text-secondary border-night-border hover:border-gold/50 hover:text-text-primary'
          }`}
        >
          <span>{tab.emoji}</span>
          <span>{tab.ar}</span>
        </button>
      ))}
    </div>
  )
}
