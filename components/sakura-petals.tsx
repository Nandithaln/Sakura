'use client'

import { useEffect, useState } from 'react'

type Petal = {
  id: number
  left: number
  size: number
  fallDuration: number
  swayDuration: number
  delay: number
  opacity: number
  color: string
  reverse: boolean
}

const COLORS = [
  'oklch(0.85 0.09 350)', // sakura pink
  'oklch(0.8 0.11 345)', // deeper pink
  'oklch(0.88 0.06 320)', // blush
  'oklch(0.86 0.07 295)', // soft lavender
]

export function SakuraPetals({ count = 16 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([])

  // Generate on the client only to avoid SSR hydration mismatches.
  useEffect(() => {
    setPetals(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 9 + Math.random() * 12,
        fallDuration: 10 + Math.random() * 9,
        swayDuration: 2.4 + Math.random() * 2.6,
        delay: Math.random() * 14,
        opacity: 0.55 + Math.random() * 0.4,
        color: COLORS[i % COLORS.length],
        reverse: Math.random() > 0.5,
      })),
    )
  }, [count])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {petals.map((p) => (
        // Outer element handles the vertical descent.
        <span
          key={p.id}
          className="absolute top-0 block will-change-transform"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              '--petal-opacity': p.opacity,
              animation: `petal-fall ${p.fallDuration}s linear ${p.delay}s infinite`,
            } as React.CSSProperties
          }
        >
          {/* Inner element handles the horizontal swing + tumble. */}
          <span
            className="block will-change-transform"
            style={{
              width: p.size,
              height: p.size,
              animation: `petal-sway ${p.swayDuration}s ease-in-out ${p.delay}s infinite alternate${
                p.reverse ? '-reverse' : ''
              }`,
            }}
          >
            <svg viewBox="0 0 20 20" width={p.size} height={p.size}>
              <path
                d="M10 1c3 2 6 5 6 9s-3 8-6 9c-3-1-6-5-6-9s3-7 6-9z"
                fill={p.color}
              />
            </svg>
          </span>
        </span>
      ))}
    </div>
  )
}
