'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, RotateCcw, PartyPopper } from 'lucide-react'
import type { QuizQuestion } from '@/lib/data'
import { cn } from '@/lib/utils'
import { saveQuizScore, addXP } from '@/lib/storage'

export function QuizRunner({ questions, lessonId }: { questions: QuizQuestion[]; lessonId?: number }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = questions[current]
  const answered = selected !== null

  function choose(i: number) {
    if (answered) return
    setSelected(i)
    if (i === q.answer) {
      setScore((s) => s + 1)
      addXP(10) // Award 10 XP for correct answer
    }
  }

  function next() {
    if (current + 1 >= questions.length) {
      // Save quiz score if lessonId provided
      if (lessonId) {
        saveQuizScore(lessonId, score + (selected === q.answer ? 1 : 0), questions.length)
      }
      setDone(true)
      return
    }
    setCurrent((c) => c + 1)
    setSelected(null)
  }

  function reset() {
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
          {perfect ? 'Perfect score! 🌸' : percentage >= 80 ? 'Great job! 🎉' : percentage >= 60 ? 'Good effort! ✨' : 'Keep practicing! 💪'}
        </h3>
        <p className="text-muted-foreground">
          You scored{' '}
          <span className="font-bold text-primary">
            {finalScore} / {questions.length}
          </span>
          {' '}({percentage}%).{' '}
          {perfect ? 'Sakura is so proud of you!' : 'Keep practicing — you are blooming!'}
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
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
        >
          <h3 className="text-heading mb-5 text-xl font-bold text-foreground">{q.question}</h3>
          <div className="grid gap-3">
            {q.choices.map((choice, i) => {
              const isCorrect = i === q.answer
              const isPicked = i === selected
              return (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => choose(i)}
                  disabled={answered}
                  className={cn(
                    'flex items-center justify-between rounded-2xl border-2 px-5 py-4 text-left text-sm font-semibold transition-colors',
                    !answered && 'border-border bg-card/60 hover:border-primary/50 hover:bg-primary/5',
                    answered && isCorrect && 'border-primary bg-primary/12 text-primary',
                    answered && isPicked && !isCorrect && 'border-destructive bg-destructive/10 text-destructive',
                    answered && !isCorrect && !isPicked && 'border-border opacity-60',
                  )}
                >
                  {choice}
                  {answered && isCorrect && <Check className="size-5 shrink-0" />}
                  {answered && isPicked && !isCorrect && <X className="size-5 shrink-0" />}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {answered && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={next}
          className="mt-6 w-full rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          {current + 1 >= questions.length ? 'See results' : 'Next question'}
        </motion.button>
      )}
    </div>
  )
}
