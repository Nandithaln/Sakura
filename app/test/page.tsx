'use client'

import { useEffect, useState } from 'react'
import { AnimatedCat } from '@/components/animated-cat'
import { getUserProgress } from '@/lib/storage'
import { lessons } from '@/lib/data'

export default function TestPage() {
  const [progress, setProgress] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setProgress(getUserProgress())
  }, [])

  if (!mounted) return <div>Loading...</div>

  return (
    <div className="space-y-8 p-8">
      <h1 className="text-3xl font-bold">🧪 Feature Test Page</h1>
      
      {/* Test 1: Animated Cat */}
      <section className="glass-strong rounded-3xl p-6">
        <h2 className="text-xl font-bold mb-4">1. Animated Cat Mascot</h2>
        <p className="mb-4 text-sm text-muted-foreground">Click the cat below:</p>
        <div className="flex justify-center">
          <AnimatedCat />
        </div>
      </section>

      {/* Test 2: Local Storage */}
      <section className="glass-strong rounded-3xl p-6">
        <h2 className="text-xl font-bold mb-4">2. Local Storage (User Progress)</h2>
        <pre className="bg-black/10 p-4 rounded-lg text-xs overflow-auto">
          {JSON.stringify(progress, null, 2)}
        </pre>
      </section>

      {/* Test 3: Lesson Data */}
      <section className="glass-strong rounded-3xl p-6">
        <h2 className="text-xl font-bold mb-4">3. Complete Lesson Data</h2>
        <p className="mb-2">Total Lessons: <strong>{lessons.length}</strong></p>
        <p className="mb-2">First Lesson: <strong>{lessons[0].title}</strong> (ID: {lessons[0].id})</p>
        <p className="mb-2">Last Lesson: <strong>{lessons[24].title}</strong> (ID: {lessons[24].id})</p>
        <p className="mb-2">Total Flashcards: <strong>{lessons.reduce((acc, l) => acc + l.vocab.length, 0)}</strong></p>
        <p className="mb-2">Total Quiz Questions: <strong>{lessons.reduce((acc, l) => acc + l.quiz.length, 0)}</strong></p>
      </section>

      {/* Test 4: SRS Functions */}
      <section className="glass-strong rounded-3xl p-6">
        <h2 className="text-xl font-bold mb-4">4. SRS System</h2>
        <p>Flashcard Reviews: <strong>{Object.keys(progress?.flashcardReviews || {}).length}</strong></p>
        <button 
          onClick={() => {
            const { updateSRSCard } = require('@/lib/storage')
            updateSRSCard('練習', 4)
            setProgress(getUserProgress())
          }}
          className="mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg"
        >
          Test SRS: Rate Card "練習" as Easy
        </button>
      </section>

      {/* Test 5: PWA */}
      <section className="glass-strong rounded-3xl p-6">
        <h2 className="text-xl font-bold mb-4">5. PWA Features</h2>
        <p>Service Worker: <strong>{typeof navigator !== 'undefined' && 'serviceWorker' in navigator ? '✅ Supported' : '❌ Not Supported'}</strong></p>
        <p>localStorage: <strong>{typeof window !== 'undefined' && 'localStorage' in window ? '✅ Available' : '❌ Not Available'}</strong></p>
      </section>
    </div>
  )
}
