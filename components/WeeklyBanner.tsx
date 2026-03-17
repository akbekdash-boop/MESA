'use client'

type Props = {
  count: number
  limit?: number
  onUpgradeClick?: () => void
}

export default function WeeklyBanner({ count, limit = 3, onUpgradeClick }: Props) {
  const remaining = limit - count
  const pct = (count / limit) * 100

  if (remaining <= 0) {
    return (
      <div className="bg-rose/10 border border-rose/30 rounded-xl px-4 py-3 flex items-center justify-between gap-4">
        <p className="font-amiri text-rose text-sm">
          🔒 استنفدتِ قصصك هذا الأسبوع
        </p>
        <button
          onClick={onUpgradeClick}
          className="text-gold text-sm font-amiri hover:underline whitespace-nowrap"
        >
          ترقية ✦
        </button>
      </div>
    )
  }

  return (
    <div className="bg-night-surface border border-night-border rounded-xl px-4 py-3">
      <div className="flex items-center justify-between mb-2">
        <p className="font-amiri text-text-secondary text-sm">
          تبقى لكِ{' '}
          <span className="text-gold font-bold">
            {remaining}
          </span>{' '}
          {remaining === 1 ? 'قصة' : 'قصص'} هذا الأسبوع
        </p>
        <button
          onClick={onUpgradeClick}
          className="text-gold text-xs font-amiri hover:underline"
        >
          ترقية ✦
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-night-border rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: pct >= 100 ? '#E8A090' : 'linear-gradient(90deg, #F4C842, #F9E49A)',
          }}
        />
      </div>
    </div>
  )
}
