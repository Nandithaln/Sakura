'use client'

import { useEffect, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { QuizRunner } from '@/components/quiz-runner'
import { lessons } from '@/lib/data'
import type { QuizQuestion } from '@/lib/data'

export default function QuizPage() {
  const [allQuestions, setAllQuestions] = useState<QuizQuestion[]>([])
  
  useEffect(() => {
    // Collect all quiz questions from all lessons and shuffle
    const questions = lessons.flatMap(lesson => lesson.quiz)
    const shuffled = questions.sort(() => Math.random() - 0.5)
    setAllQuestions(shuffled.slice(0, 20)) // Take 20 random questions
  }, [])
  
  if (allQuestions.length === 0) {
    return <div>Loading quiz...</div>
  }

  return (
    <div>
      <PageHeader
        title="Quiz"
        subtitle="Test your N4 grammar and vocabulary across all lessons. Get instant feedback on every answer and a final score at the end."
      />
      <div className="mx-auto max-w-2xl">
        <QuizRunner questions={allQuestions} />
      </div>
    </div>
  )
}
