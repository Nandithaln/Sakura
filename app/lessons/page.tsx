'use client'

import { useEffect, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { LessonCard } from '@/components/lesson-card'
import { lessons } from '@/lib/data'
import { getUserProgress } from '@/lib/storage'

export default function LessonsPage() {
  const [userProgress, setUserProgress] = useState<ReturnType<typeof getUserProgress> | null>(null)
  
  useEffect(() => {
    setUserProgress(getUserProgress())
  }, [])
  
  if (!userProgress) {
    return <div>Loading...</div>
  }
  
  const lessonsWithProgress = lessons.map(lesson => ({
    ...lesson,
    progress: userProgress.lessonProgress[lesson.id] || 0,
  }))
  
  return (
    <div>
      <PageHeader
        title="Lessons"
        subtitle="JLPT N4 grammar, lessons 26 to 50. Tap any blossom to dive into the full breakdown, examples, vocab, flashcards, and a quiz."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {lessonsWithProgress.map((lesson, i) => (
          <LessonCard key={lesson.id} lesson={lesson} index={i} />
        ))}
      </div>
    </div>
  )
}
