'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, Lock, Play } from 'lucide-react'
import type { Lesson } from '@/lib/data'
import { cn } from '@/lib/utils'

export function LessonCard({ lesson, index = 0 }: { lesson: Lesson; index?: number }) {
  const completed = lesson.progress === 100
  const inProgress = lesson.progress > 0 && lesson.progress < 100
  const locked = lesson.progress === 0 && lesson.id > 32

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: (index % 8) * 0.04 }}
      whileHover={{ y: -6 }}
    >
      <Link
        href={`/lessons/${lesson.id}`}
        className="glass group block h-full rounded-3xl p-5 shadow-sm transition-shadow hover:shadow-xl"
      >
        <div className="flex items-center justify-between">
          <span className="text-heading grid size-11 place-items-center rounded-2xl bg-primary/12 text-sm font-bold text-primary">
            {lesson.id}
          </span>
          <span className="rounded-full bg-accent/50 px-2.5 py-1 text-xs font-semibold text-accent-foreground">
            {lesson.level}
          </span>
        </div>

        <p className="text-heading mt-4 text-2xl font-bold text-foreground">{lesson.title}</p>
        <p className="text-sm text-muted-foreground">{lesson.meaning}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-lg bg-primary/8 px-2.5 py-0.5 text-[11px] font-bold text-primary">
            {lesson.vocab.length} vocab
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-accent/35 px-2.5 py-0.5 text-[11px] font-bold text-accent-foreground">
            {lesson.quiz?.length || 0} quiz Qs
          </span>
        </div>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span className="flex items-center gap-1">
              {completed ? (
                <>
                  <CheckCircle2 className="size-3.5 text-primary" /> Completed
                </>
              ) : locked ? (
                <>
                  <Lock className="size-3.5" /> Locked
                </>
              ) : (
                <>
                  <Play className="size-3.5 text-primary" /> In progress
                </>
              )}
            </span>
            <span>{lesson.progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                'h-full rounded-full transition-all',
                completed ? 'bg-primary' : inProgress ? 'bg-primary/70' : 'bg-muted-foreground/20'
              )}
              style={{ width: `${lesson.progress}%` }}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
