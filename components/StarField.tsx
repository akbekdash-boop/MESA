'use client'

import { useMemo } from 'react'

type Star = {
  top: string
  left: string
  size: number
  delay: string
  duration: string
  opacity: number
}

function generateStars(count: number): Star[] {
  // Deterministic via seed — avoids hydration mismatch
  const stars: Star[] = []
  // Simple pseudo-random using index
  for (let i = 0; i < count; i++) {
    const seed = (i * 9301 + 49297) % 233280
    const rand = (offset: number) => ((seed * (offset + 1)) % 233280) / 233280

    stars.push({
      top: `${rand(1) * 100}%`,
      left: `${rand(2) * 100}%`,
      size: rand(3) > 0.85 ? 3 : rand(3) > 0.6 ? 2 : 1,
      delay: `${(rand(4) * 5).toFixed(2)}s`,
      duration: `${(2 + rand(5) * 4).toFixed(2)}s`,
      opacity: 0.4 + rand(6) * 0.6,
    })
  }
  return stars
}

export default function StarField({ count = 150 }: { count?: number }) {
  const stars = useMemo(() => generateStars(count), [count])

  return (
    <div className="stars-container" aria-hidden="true">
      {stars.map((star, i) => (
        <span
          key={i}
          className="star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animation: `twinkle ${star.duration} ${star.delay} ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  )
}
