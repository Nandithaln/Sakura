'use client'

import { useState } from 'react'

export function FlipCard({
  word,
  reading,
  meaning,
  className = '',
}: {
  word: string
  reading: string
  meaning: string
  className?: string
}) {
  const [flipped, setFlipped] = useState(false)

  return (
    <button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      className={`group relative w-full [perspective:1200px] ${className}`}
      aria-label={`Flashcard ${word}. Tap to flip.`}
    >
      <div
        className="relative h-56 w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* Front */}
        <div className="glass-strong absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-3xl p-6 [backface-visibility:hidden]">
          <span className="text-heading text-5xl font-bold text-foreground">{word}</span>
          <span className="text-xs font-medium text-muted-foreground">Tap to reveal</span>
        </div>
        {/* Back */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-3xl bg-primary p-6 text-primary-foreground [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="text-heading text-2xl font-bold">{reading}</span>
          <span className="text-lg opacity-90">{meaning}</span>
        </div>
      </div>
    </button>
  )
}
