'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, RotateCcw, PartyPopper, Volume2, Loader } from 'lucide-react'
import type { ChoukaQuestion } from '@/lib/data'
import { cn } from '@/lib/utils'
import { saveQuizScore, addXP } from '@/lib/storage'
import { speakJapanese, stopSpeech } from '@/lib/audio'

export function ChoukaRunner({ questions }: { questions: ChoukaQuestion[] }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasPlayedAudio, setHasPlayedAudio] = useState(true) // Auto-play first time

  const q = questions[current]
  const answered = selected !== null

  // Auto-play audio on question load
  useEffect(() => {
    setHasPlayedAudio(true)
    playAudio()
    return () => {
      stopSpeech()
    }
  }, [current])

  function playAudio() {
    if (isPlaying) return
    
    setIsPlaying(true)
    speakJapanese(q.japanese)
      .then(() => {
        setIsPlaying(false)
      })
      .catch(() => {
        setIsPlaying(false)
      })
  }

  function choose(i: number) {
    if (answered) return
    setSelected(i)
    if (i === q.answer) {
      setScore((s) => s + 1)
      addXP(15) // Award 15 XP for correct listening answer
    }
  }

  function next() {
    stopSpeech()

    if (current + 1 >= questions.length) {
      setDone(true)
      return
    }
    setCurrent((c) => c + 1)
    setSelected(null)
  }

  function reset() {
    stopSpeech()
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setDone(false)
  }

  if (done) {
    const finalScore = score
    const perfect = finalScore === questions.length
    const percentage = Math.round((finalScore / questions.length) * 100)

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong flex flex-col items-center gap-4 rounded-[2rem] p-10 text-center"
      >
        <span className="grid size-16 place-items-center rounded-3xl bg-primary/15 text-primary">
          <PartyPopper className="size-8" />
        </span>
        <h3 className="text-heading text-2xl font-bold text-foreground">
          {perfect ? 'Perfect listening! 🎧' : percentage >= 80 ? 'Great job! 🎉' : percentage >= 60 ? 'Good effort! ✨' : 'Keep practicing! 💪'}
        </h3>
        <p className="text-muted-foreground">
          You scored{' '}
          <span className="font-bold text-primary">
            {finalScore} / {questions.length}
          </span>
          {' '}({percentage}%).{' '}
          {perfect ? 'Your listening skills are blooming!' : 'Keep practicing — you are improving!'}
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
        >
          <RotateCcw className="size-4" /> Try again
        </button>
      </motion.div>
    )
  }

  return (
    <div className="glass-strong rounded-[2rem] p-6 sm:p-8">
      <div className="mb-5 flex items-center justify-between text-sm font-semibold text-muted-foreground">
        <span>
          Question {current + 1} of {questions.length}
        </span>
        <span className="text-primary">Score: {score}</span>
      </div>
      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${((current + (answered ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Audio Player */}
          <div className="flex flex-col gap-4">
            <p className="text-lg font-semibold text-foreground">Listen to the audio:</p>
            <button
              onClick={playAudio}
              disabled={isPlaying}
              className={cn(
                'mx-auto flex items-center gap-3 rounded-2xl px-8 py-4 font-bold transition-all',
                isPlaying
                  ? 'bg-primary/30 text-primary cursor-not-allowed'
                  : 'bg-primary text-primary-foreground hover:scale-105 active:scale-95'
              )}
            >
              {isPlaying ? (
                <>
                  <Loader className="size-5 animate-spin" />
                  Playing...
                </>
              ) : (
                <>
                  <Volume2 className="size-5" />
                  Play Audio
                </>
              )}
            </button>
            
            {/* Show Japanese text and romaji */}
            <div className="rounded-xl bg-muted p-4 text-center">
              <p className="text-xl font-bold text-foreground">{q.japanese}</p>
              <p className="mt-2 text-sm text-muted-foreground italic">{q.romaji}</p>
            </div>
          </div>

          {/* Question */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">{q.question}</h3>

            {/* Choices */}
            <div className="space-y-2">
              {q.choices.map((choice, i) => {
                const isCorrect = i === q.answer
                const isSelected = i === selected
                const showCorrect = answered && isCorrect
                const showWrong = answered && isSelected && !isCorrect

                return (
                  <motion.button
                    key={i}
                    onClick={() => choose(i)}
                    disabled={answered}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={cn(
                      'w-full rounded-xl border-2 p-4 text-left transition-all',
                      !answered && 'hover:border-primary hover:bg-primary/5 cursor-pointer',
                      !answered && !isSelected && 'border-muted',
                      !answered && isSelected && 'border-primary bg-primary/10',
                      answered && !isSelected && !isCorrect && 'border-muted',
                      showCorrect && 'border-green-500 bg-green-50 dark:bg-green-950',
                      showWrong && 'border-red-500 bg-red-50 dark:bg-red-950',
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{choice}</span>
                      {showCorrect && <Check className="size-5 text-green-500" />}
                      {showWrong && <X className="size-5 text-red-500" />}
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Explanation */}
          {answered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={cn(
                'rounded-xl p-4',
                selected === q.answer ? 'bg-green-50 dark:bg-green-950' : 'bg-amber-50 dark:bg-amber-950'
              )}
            >
              <p className="text-sm font-semibold text-foreground">Explanation:</p>
              <p className="mt-2 text-sm text-muted-foreground">{q.explanation}</p>
            </motion.div>
          )}

          {/* Next Button */}
          {answered && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={next}
              className="w-full rounded-2xl bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              {current + 1 >= questions.length ? 'See Results' : 'Next Question'}
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
