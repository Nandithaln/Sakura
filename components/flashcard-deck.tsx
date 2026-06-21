'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, RotateCcw, ThumbsUp, ThumbsDown } from 'lucide-react'
import { flashcards } from '@/lib/data'
import { getDueFlashcards, updateSRSCard, getUserProgress } from '@/lib/storage'
import { AudioButton } from '@/components/audio-button'

export function FlashcardDeck() {
  const [dueCards, setDueCards] = useState<typeof flashcards>([])
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [dir, setDir] = useState(1)
  const [userProgress, setUserProgress] = useState<any>(null)

  // Load study session cards ONCE on mount to ensure stable session state
  useEffect(() => {
    const cards = getDueFlashcards(flashcards)
    setDueCards(cards.length > 0 ? cards : flashcards.slice(0, 20))
    setUserProgress(getUserProgress())
  }, [])

  if (dueCards.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-muted-foreground font-semibold">
        Loading flashcards...
      </div>
    )
  }

  const card = dueCards[index]

  function go(step: number) {
    setDir(step)
    setFlipped(false)
    setIndex((i) => (i + step + dueCards.length) % dueCards.length)
  }

  function rateCard(quality: number) {
    updateSRSCard(card.word, quality)
    
    // Refresh user stats
    setUserProgress(getUserProgress())
    
    // Move to next card after a small delay
    setTimeout(() => {
      go(1)
    }, 200)
  }

  // Compute SRS Statistics
  const reviews = userProgress?.flashcardReviews || {}
  const totalReviewed = Object.keys(reviews).length
  
  let masteredCount = 0
  let learningCount = 0
  Object.values(reviews).forEach((c: any) => {
    if (c.repetitions >= 3) {
      masteredCount++
    } else if (c.repetitions > 0) {
      learningCount++
    }
  })
  
  const newCardsCount = Math.max(0, flashcards.length - totalReviewed)

  return (
    <div className="mx-auto max-w-xl px-1">
      {/* SRS Stats Summary - Compact layout */}
      <div className="grid grid-cols-4 gap-2.5 mb-4">
        <div className="p-2.5 rounded-2xl bg-accent/25 border border-border/40 text-center shadow-sm">
          <span className="block text-xl font-bold text-foreground leading-tight">{dueCards.length}</span>
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Due</span>
        </div>
        <div className="p-2.5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100/40 text-center shadow-sm">
          <span className="block text-xl font-bold text-blue-600 dark:text-blue-400 leading-tight">{learningCount}</span>
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Learning</span>
        </div>
        <div className="p-2.5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100/40 text-center shadow-sm">
          <span className="block text-xl font-bold text-emerald-600 dark:text-emerald-400 leading-tight">{masteredCount}</span>
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Mastered</span>
        </div>
        <div className="p-2.5 rounded-2xl bg-muted/40 border border-border/40 text-center shadow-sm">
          <span className="block text-xl font-bold text-muted-foreground leading-tight">{newCardsCount}</span>
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">New</span>
        </div>
      </div>

      {/* Info bar - Compact */}
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-muted-foreground">
        <span>
          Card {index + 1} of {dueCards.length}
        </span>
        <button
          onClick={() => {
            setIndex(0)
            setFlipped(false)
          }}
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          <RotateCcw className="size-3" /> Restart Session
        </button>
      </div>

      {/* Progress bar - Compact */}
      <div className="mb-3.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${((index + 1) / dueCards.length) * 100}%` }}
        />
      </div>

      {/* 3D Flip Card Container - Using motion.div to avoid nested button HTML issues */}
      <div className="relative h-60 w-full [perspective:1400px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 80, rotate: dir * 3 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: dir * -80, rotate: dir * -3 }}
            transition={{ duration: 0.25 }}
            onClick={() => setFlipped((v) => !v)}
            className="absolute inset-0 w-full cursor-pointer select-none rounded-[2rem] shadow-md hover:shadow-lg transition-shadow duration-300"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              className="relative h-full w-full"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Card Front - Conditionally hidden to avoid browser 3D flattening visibility errors */}
              <div 
                className="glass-strong absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-[2rem] border border-border/40 p-6 backface-hidden"
                style={{ 
                  backfaceVisibility: 'hidden', 
                  WebkitBackfaceVisibility: 'hidden',
                  opacity: flipped ? 0 : 1,
                  pointerEvents: flipped ? 'none' : 'auto'
                }}
              >
                <span className="text-heading text-5xl font-extrabold text-foreground tracking-tight">{card.word}</span>
                <span className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase opacity-75 mt-1">Tap card to flip</span>
              </div>

              {/* Card Back - Conditionally counter-rotated to align correctly and avoid mirroring */}
              <div 
                className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 rounded-[2rem] bg-primary p-6 text-primary-foreground backface-hidden"
                style={{ 
                  backfaceVisibility: 'hidden', 
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  opacity: flipped ? 1 : 0,
                  pointerEvents: flipped ? 'auto' : 'none'
                }}
              >
                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <span className="text-heading text-3xl font-extrabold">{card.reading}</span>
                  <AudioButton 
                    text={card.word} 
                    variant="icon" 
                    size="sm" 
                    className="bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 border-none rounded-xl" 
                  />
                </div>
                <span className="text-lg font-medium opacity-90 max-w-sm text-center leading-snug px-2">{card.meaning}</span>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Spaced Repetition Controls */}
      <div className="mt-4.5 flex flex-col gap-3.5">
        <div className="flex items-center justify-center gap-3.5">
          <button
            onClick={() => go(-1)}
            className="grid size-11 place-items-center rounded-2xl bg-card text-foreground shadow-sm transition-transform active:scale-95 hover:text-primary border border-border/40 cursor-pointer"
            aria-label="Previous card"
          >
            <ChevronLeft className="size-5.5" />
          </button>
          
          <button
            onClick={() => setFlipped((v) => !v)}
            className="rounded-2xl bg-primary px-7 py-3 text-sm font-bold text-primary-foreground transition-transform active:scale-95 shadow-md shadow-primary/10 cursor-pointer"
          >
            {flipped ? 'Hide answer' : 'Reveal answer'}
          </button>
          
          <button
            onClick={() => go(1)}
            className="grid size-11 place-items-center rounded-2xl bg-card text-foreground shadow-sm transition-transform active:scale-95 hover:text-primary border border-border/40 cursor-pointer"
            aria-label="Next card"
          >
            <ChevronRight className="size-5.5" />
          </button>
        </div>

        {/* SRS Rating triggers */}
        <div className="h-14">
          <AnimatePresence>
            {flipped && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center justify-center gap-3"
              >
                <button
                  onClick={() => rateCard(2)}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-destructive/20 bg-destructive/10 px-5 py-2.5 text-xs font-semibold text-destructive transition-transform active:scale-95 shadow-sm cursor-pointer"
                >
                  <ThumbsDown className="size-3.5" /> Still Studying
                </button>
                <button
                  onClick={() => rateCard(4)}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-250 bg-emerald-500/10 px-5 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 transition-transform active:scale-95 shadow-sm cursor-pointer"
                >
                  <ThumbsUp className="size-3.5" /> I Know This!
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
