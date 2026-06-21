'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, Check, X, RotateCcw, CheckCircle2, Award, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react'
import { getLesson } from '@/lib/data'
import { AudioButton } from '@/components/audio-button'
import { updateLessonProgress } from '@/lib/storage'

export default function FlashcardsDeckPage() {
  const params = useParams()
  const id = Number(params.id)
  const lesson = getLesson(id)
  
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [knownList, setKnownList] = useState<Record<string, boolean>>({})
  const [isCompleted, setIsCompleted] = useState(false)

  const vocab = lesson?.vocab || []
  const currentCard = vocab[currentIndex]

  // Track progress
  useEffect(() => {
    if (vocab.length > 0) {
      const progressPercent = Math.min(
        100,
        Math.round((Object.keys(knownList).length / vocab.length) * 50) + 50
      )
      updateLessonProgress(id, progressPercent)
    }
  }, [id, knownList, vocab.length])

  if (!lesson || vocab.length === 0) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-foreground">No vocabulary in this lesson.</h2>
        <Link href={`/lessons/${id}`} className="text-primary hover:underline mt-4 inline-block">
          Back to lesson
        </Link>
      </div>
    )
  }

  const handleNext = () => {
    setFlipped(false)
    setTimeout(() => {
      if (currentIndex < vocab.length - 1) {
        setCurrentIndex((prev) => prev + 1)
      } else {
        setIsCompleted(true)
      }
    }, 200)
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setFlipped(false)
      setTimeout(() => {
        setCurrentIndex((prev) => prev - 1)
      }, 200)
    }
  }

  const markKnown = (isKnown: boolean) => {
    if (currentCard) {
      setKnownList((prev) => ({
        ...prev,
        [currentCard.word]: isKnown,
      }))
      handleNext()
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setFlipped(false)
    setKnownList({})
    setIsCompleted(false)
  }

  const knownCount = Object.values(knownList).filter(Boolean).length
  const stillLearningCount = vocab.length - knownCount

  if (isCompleted) {
    return (
      <div className="max-w-md mx-auto py-12 px-4 text-center">
        <div className="glass rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden">
          {/* Decorative cherry blossoms */}
          <div className="absolute top-0 right-0 size-20 bg-primary/10 rounded-bl-full pointer-events-none" />
          
          <div className="inline-flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-6 animate-bounce">
            <Award className="size-10" />
          </div>
          
          <h1 className="text-heading text-3xl font-extrabold text-foreground">Lesson {id} Complete!</h1>
          <p className="text-muted-foreground mt-2">
            You have successfully reviewed all the vocabulary cards.
          </p>

          <div className="grid grid-cols-2 gap-4 my-8">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
              <span className="block text-2xl font-bold text-emerald-600 dark:text-emerald-400">{knownCount}</span>
              <span className="text-xs text-muted-foreground font-semibold">Known Words</span>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30">
              <span className="block text-2xl font-bold text-amber-600 dark:text-amber-400">{stillLearningCount}</span>
              <span className="text-xs text-muted-foreground font-semibold">Still Studying</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href={`/lessons/${id}`}
              className="w-full inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold hover:bg-primary/95 transition-all shadow-md shadow-primary/10"
            >
              <CheckCircle2 className="size-4" /> Return to Lesson
            </Link>
            <button
              onClick={handleRestart}
              className="w-full inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-2xl border border-border/80 hover:bg-accent/50 font-semibold text-foreground transition-all"
            >
              <RotateCcw className="size-4" /> Restart Study Deck
            </button>
          </div>
        </div>
      </div>
    )
  }

  const progressPercent = Math.round(((currentIndex) / vocab.length) * 100)

  return (
    <div className="max-w-xl mx-auto py-8 px-4 space-y-6 pb-16">
      <div className="flex items-center justify-between">
        <Link
          href={`/lessons/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" /> Back to Lesson
        </Link>
        <span className="text-xs font-bold text-muted-foreground bg-accent/40 px-3 py-1 rounded-full">
          Card {currentIndex + 1} of {vocab.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="w-full h-2 rounded-full bg-accent/30 overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-semibold text-muted-foreground">
          <span>START</span>
          <span>{progressPercent}% COMPLETE</span>
          <span>GOAL</span>
        </div>
      </div>

      {/* Interactive Deck Card */}
      <div className="w-full [perspective:1200px]">
        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          className="w-full text-left focus:outline-none"
        >
          <div
            className="relative h-72 w-full transition-transform duration-500 [transform-style:preserve-3d] cursor-pointer"
            style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
          >
            {/* Front */}
            <div className="glass-strong absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[2.5rem] p-8 [backface-visibility:hidden] shadow-md border border-border/50">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">Word</span>
              <span className="text-heading text-5xl font-extrabold text-foreground text-center">
                {currentCard.word}
              </span>
              <span className="text-xs font-medium text-muted-foreground flex items-center gap-1 mt-2">
                <RefreshCw className="size-3" /> Tap to flip card
              </span>
            </div>

            {/* Back */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-[2.5rem] bg-primary p-8 text-primary-foreground [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-md">
              <span className="text-xs font-semibold uppercase tracking-wider opacity-70">Reading & Meaning</span>
              <div className="flex items-center gap-2">
                <span className="text-heading text-3xl font-extrabold">{currentCard.reading}</span>
                <AudioButton text={currentCard.word} variant="icon" size="sm" className="bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 border-none" />
              </div>
              <span className="text-xl text-center font-medium opacity-90 max-w-sm mt-1">
                {currentCard.meaning}
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Study Deck Buttons */}
      <div className="flex items-center justify-between gap-4 mt-6">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl border border-border bg-background hover:bg-accent/40 disabled:opacity-40 disabled:pointer-events-none transition-all font-semibold text-sm text-foreground"
        >
          <ChevronLeft className="size-4" /> Previous
        </button>
        
        <button
          onClick={() => setFlipped((prev) => !prev)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 transition-all font-semibold text-sm"
        >
          <RefreshCw className="size-4" /> Flip Card
        </button>

        <button
          onClick={handleNext}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl border border-border bg-background hover:bg-accent/40 transition-all font-semibold text-sm text-foreground"
        >
          Skip <ChevronRight className="size-4" />
        </button>
      </div>

      {/* Review choices */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <button
          onClick={() => markKnown(false)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-50 hover:bg-amber-100/80 border border-amber-200 text-amber-700 font-semibold transition-all shadow-sm"
        >
          <X className="size-4" /> Still Studying
        </button>
        <button
          onClick={() => markKnown(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-700 font-semibold transition-all shadow-sm"
        >
          <Check className="size-4" /> I Know This!
        </button>
      </div>
    </div>
  )
}
