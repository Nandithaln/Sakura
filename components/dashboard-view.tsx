'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { BookCheck, Star, Flame, Award, ArrowRight, Sparkles } from 'lucide-react'
import { StatCard } from '@/components/stat-card'
import { LessonCard } from '@/components/lesson-card'
import { AchievementBadge } from '@/components/achievement-badge'
import { AnimatedCat } from '@/components/animated-cat'
import { lessons, achievements as staticAchievements } from '@/lib/data'
import { getUserProgress } from '@/lib/storage'

export function DashboardView() {
  const [userProgress, setUserProgress] = useState<ReturnType<typeof getUserProgress> | null>(null)
  
  useEffect(() => {
    setUserProgress(getUserProgress())
  }, [])
  
  if (!userProgress) {
    return <div>Loading...</div>
  }
  
  // Find current lesson - first incomplete one or lesson 26
  const currentLesson = lessons.find(l => (userProgress.lessonProgress[l.id] || 0) < 100) || lessons[0]
  
  // Update achievements unlocked status
  const achievements = staticAchievements.map(a => ({
    ...a,
    unlocked: userProgress.achievements.includes(a.name),
  }))

  return (
    <div className="space-y-10">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-10"
      >
        <div className="relative z-10 grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="size-3.5" /> Day {userProgress.streak} streak
            </span>
            <h1 className="text-heading mt-4 text-4xl font-bold text-balance text-foreground sm:text-5xl">
              Welcome back, Sakura!
            </h1>
            <p className="mt-3 max-w-md text-pretty text-muted-foreground">
              Your cherry blossoms are blooming. Keep up the momentum and master JLPT N4 grammar one
              cozy lesson at a time.
            </p>
            <Link
              href={`/lessons/${currentLesson.id}`}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_10px_30px_-8px_var(--primary)] transition-transform hover:scale-105"
            >
              Continue Learning <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="flex justify-center md:justify-end">
            <AnimatedCat />
          </div>
        </div>
        <div className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 size-48 rounded-full bg-accent/30 blur-3xl" />
      </motion.section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Lessons completed" value={String(userProgress.lessonsCompleted.length)} icon={BookCheck} index={0} />
        <StatCard label="XP points" value={userProgress.xp.toLocaleString()} icon={Star} index={1} />
        <StatCard label="Current streak" value={`${userProgress.streak} days`} icon={Flame} index={2} />
        <StatCard label="Achievements" value={String(userProgress.achievements.length)} icon={Award} index={3} />
      </section>

      {/* Current lesson */}
      <section>
        <h2 className="text-heading mb-4 text-2xl font-bold text-foreground">Continue where you left off</h2>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong flex flex-col items-start gap-5 rounded-[2rem] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <span className="text-heading grid size-16 shrink-0 place-items-center rounded-3xl bg-primary text-2xl font-bold text-primary-foreground">
            {currentLesson.id}
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-primary">Lesson {currentLesson.id} · {currentLesson.level}</p>
            <p className="text-heading text-2xl font-bold text-foreground">{currentLesson.title}</p>
            <p className="mt-1 max-w-xl text-pretty text-sm text-muted-foreground">{currentLesson.summary}</p>
          </div>
          <Link
            href={`/lessons/${currentLesson.id}`}
            className="inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            Start lesson <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </section>

      {/* Lesson grid */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-heading text-2xl font-bold text-foreground">Lessons 26 – 50</h2>
          <Link href="/lessons" className="text-sm font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {lessons.slice(0, 8).map((lesson, i) => {
            const progress = userProgress.lessonProgress[lesson.id] || 0
            return (
              <LessonCard key={lesson.id} lesson={{ ...lesson, progress }} index={i} />
            )
          })}
        </div>
      </section>

      {/* Achievements */}
      <section>
        <h2 className="text-heading mb-4 text-2xl font-bold text-foreground">Your achievements</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {achievements.slice(0, 5).map((a, i) => (
            <AchievementBadge key={a.name} {...a} index={i} />
          ))}
        </div>
      </section>
    </div>
  )
}
