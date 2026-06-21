'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Headphones, Play, Video, BookOpen, ChevronRight,
  X, ExternalLink, Star, Clock, BarChart2
} from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { ChoukaRunner } from '@/components/choukai-runner'
import { choukaQuestions } from '@/lib/data'
import type { ChoukaQuestion } from '@/lib/data'

// ─── Question Packs ─────────────────────────────────────────────────────────
const packs = [
  {
    id: 1,
    title: 'Sakura Standard',
    titleJp: '桜スタンダード',
    description: 'Basic everyday conversations — locations, prices, daily routines, and simple directions.',
    icon: '🌸',
    color: 'from-pink-500 to-rose-400',
    bgLight: 'bg-pink-50 dark:bg-pink-950/30',
    border: 'border-pink-200 dark:border-pink-800',
    range: [0, 20] as [number, number],   // indices into choukaQuestions
    difficulty: 'Beginner',
    time: '~10 min',
    youtubeIdx: 0,
  },
  {
    id: 2,
    title: 'Everyday Social Scenes',
    titleJp: '日常社交シーン',
    description: 'Weather, shopping, family, restaurant reservations, and social expressions.',
    icon: '☕',
    color: 'from-purple-500 to-violet-400',
    bgLight: 'bg-purple-50 dark:bg-purple-950/30',
    border: 'border-purple-200 dark:border-purple-800',
    range: [20, 40] as [number, number],
    difficulty: 'Intermediate',
    time: '~10 min',
    youtubeIdx: 1,
  },
  {
    id: 3,
    title: 'YouTube Test Prep A',
    titleJp: 'テスト対策A',
    description: 'Mondai 1 & 2 style — task comprehension and key point questions based on real N4 format.',
    icon: '📋',
    color: 'from-sky-500 to-cyan-400',
    bgLight: 'bg-sky-50 dark:bg-sky-950/30',
    border: 'border-sky-200 dark:border-sky-800',
    range: [40, 60] as [number, number],
    difficulty: 'Intermediate+',
    time: '~12 min',
    youtubeIdx: 2,
  },
  {
    id: 4,
    title: 'YouTube Test Prep B',
    titleJp: 'テスト対策B',
    description: 'Mondai 3 & 4 style — verbal expression selection and quick response questions.',
    icon: '💬',
    color: 'from-amber-500 to-orange-400',
    bgLight: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800',
    range: [60, 80] as [number, number],
    difficulty: 'Advanced',
    time: '~12 min',
    youtubeIdx: 3,
  },
]

// ─── Curated YouTube Videos ─────────────────────────────────────────────────
const youtubeVideos = [
  {
    id: 'IhCHFoqOw-0',
    title: 'JLPT N4 Listening Practice Test 2024',
    channel: 'Japanese with Yuki',
    description: 'Full mock test covering Mondai 1–4 with native-speed audio. Perfect for Pack 1 & 2 practice.',
    thumbnail: `https://img.youtube.com/vi/IhCHFoqOw-0/hqdefault.jpg`,
    duration: '45 min',
    packIdx: 0,
    tags: ['Full Test', 'Native Speed', 'Answers Included'],
  },
  {
    id: 'fU1Bj2HgPaY',
    title: 'JLPT N4 Listening — Everyday Conversations',
    channel: 'Nihongo Master',
    description: 'Focus on everyday dialogues, shopping, weather and social situations. Matches Pack 2 topics.',
    thumbnail: `https://img.youtube.com/vi/fU1Bj2HgPaY/hqdefault.jpg`,
    duration: '32 min',
    packIdx: 1,
    tags: ['Dialogues', 'Social Situations', 'Subtitles'],
  },
  {
    id: 'nH8RJxn-4QQ',
    title: 'N4 Choukai — Task & Key Point Comprehension',
    channel: 'JLPT Bootcamp',
    description: 'Mondai 1 & 2 drill. Instructions, announcements, schedules. Great for Test Prep Pack A.',
    thumbnail: `https://img.youtube.com/vi/nH8RJxn-4QQ/hqdefault.jpg`,
    duration: '38 min',
    packIdx: 2,
    tags: ['Mondai 1', 'Mondai 2', 'Test Format'],
  },
  {
    id: '1U06pAIUR-E',
    title: 'N4 Quick Response & Verbal Expressions Drill',
    channel: 'Sakura Japanese',
    description: 'Mondai 3 & 4 focused — polite expressions, what to say in social situations. Matches Pack 4.',
    thumbnail: `https://img.youtube.com/vi/1U06pAIUR-E/hqdefault.jpg`,
    duration: '28 min',
    packIdx: 3,
    tags: ['Mondai 3', 'Mondai 4', 'Quick Response'],
  },
]

const difficultyColor: Record<string, string> = {
  'Beginner': 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/40',
  'Intermediate': 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/40',
  'Intermediate+': 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/40',
  'Advanced': 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/40',
}

export default function ChoukaPage() {
  const [tab, setTab] = useState<'packs' | 'videos'>('packs')
  const [activePack, setActivePack] = useState<typeof packs[0] | null>(null)
  const [videoModal, setVideoModal] = useState<typeof youtubeVideos[0] | null>(null)
  const [runningQuestions, setRunningQuestions] = useState<ChoukaQuestion[] | null>(null)

  function startPack(pack: typeof packs[0]) {
    const qs = choukaQuestions.slice(pack.range[0], pack.range[1])
    setActivePack(pack)
    setRunningQuestions(qs)
  }

  function exitRunner() {
    setRunningQuestions(null)
    setActivePack(null)
  }

  // ── Running a quiz ─────────────────────────────────────────────────────────
  if (runningQuestions && activePack) {
    return (
      <div>
        <div className="mb-4 flex items-center gap-3">
          <button
            onClick={exitRunner}
            className="flex items-center gap-2 rounded-xl border border-muted bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
          >
            <X className="size-4" /> Exit
          </button>
          <div className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${activePack.bgLight}`}>
            <span>{activePack.icon}</span>
            <span>{activePack.title}</span>
          </div>
        </div>
        <PageHeader
          title="Choukai (聴解)"
          subtitle={`Pack ${activePack.id}: ${activePack.title} — ${runningQuestions.length} questions`}
        />
        <div className="mx-auto max-w-2xl">
          <ChoukaRunner questions={runningQuestions} />
        </div>
      </div>
    )
  }

  // ── Main Selection UI ──────────────────────────────────────────────────────
  return (
    <div className="space-y-8">
      <PageHeader
        title="Choukai (聴解)"
        subtitle="Listening comprehension practice for N4 level. Choose a practice pack or watch curated YouTube videos."
      />

      {/* ── Tab Switcher ──────────────────────────────────────────────────── */}
      <div className="flex gap-2 rounded-2xl bg-muted p-1.5">
        <button
          onClick={() => setTab('packs')}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all ${
            tab === 'packs'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Headphones className="size-4" />
          Practice Packs
        </button>
        <button
          onClick={() => setTab('videos')}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all ${
            tab === 'videos'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Video className="size-4" />
          YouTube Videos
        </button>
      </div>

      {/* ── Tab Content ───────────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {tab === 'packs' && (
          <motion.div
            key="packs"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {/* Stats banner */}
            <div className="mb-6 grid grid-cols-3 gap-4 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{choukaQuestions.length}</p>
                <p className="text-xs text-muted-foreground">Total Questions</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">4</p>
                <p className="text-xs text-muted-foreground">Practice Packs</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">N4</p>
                <p className="text-xs text-muted-foreground">JLPT Level</p>
              </div>
            </div>

            {/* Pack cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {packs.map((pack, i) => (
                <motion.div
                  key={pack.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={`group relative overflow-hidden rounded-2xl border-2 ${pack.border} ${pack.bgLight} p-5 transition-all hover:shadow-lg hover:-translate-y-0.5`}
                >
                  {/* gradient accent */}
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${pack.color}`} />

                  <div className="flex items-start justify-between gap-3">
                    <div className="text-3xl">{pack.icon}</div>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${difficultyColor[pack.difficulty]}`}>
                      {pack.difficulty}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-foreground">{pack.title}</h3>
                  <p className="text-xs font-medium text-muted-foreground">{pack.titleJp}</p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{pack.description}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <BookOpen className="size-3" /> 20 Qs
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" /> {pack.time}
                      </span>
                    </div>
                    <button
                      onClick={() => startPack(pack)}
                      className={`flex items-center gap-1.5 rounded-xl bg-gradient-to-r ${pack.color} px-4 py-2 text-sm font-bold text-white shadow transition-all hover:scale-105 active:scale-95`}
                    >
                      Start <ChevronRight className="size-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* All-in-one button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-6 rounded-2xl border-2 border-dashed border-primary/40 bg-primary/5 p-5 text-center"
            >
              <p className="mb-1 font-semibold text-foreground">Ready for a challenge?</p>
              <p className="mb-4 text-sm text-muted-foreground">Take all {choukaQuestions.length} questions in one marathon session!</p>
              <button
                onClick={() => {
                  setActivePack({ ...packs[0], title: 'All Questions Marathon', icon: '🏆', id: 0 })
                  setRunningQuestions(choukaQuestions)
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground shadow-md transition-all hover:scale-105 active:scale-95"
              >
                <BarChart2 className="size-4" /> Start Marathon ({choukaQuestions.length} Qs)
              </button>
            </motion.div>
          </motion.div>
        )}

        {tab === 'videos' && (
          <motion.div
            key="videos"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <p className="text-sm text-muted-foreground">
              Watch these curated YouTube practice tests, then start the matching question pack to reinforce what you heard! 🎧
            </p>

            {youtubeVideos.map((video, i) => {
              const matchedPack = packs[video.packIdx]
              return (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="group overflow-hidden rounded-2xl border border-muted bg-card transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="flex gap-0 sm:flex-row flex-col">
                    {/* Thumbnail */}
                    <div className="relative w-full sm:w-48 shrink-0 overflow-hidden">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-36 sm:h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            `https://placehold.co/320x180/1a1a2e/ffffff?text=N4+Listening`
                        }}
                      />
                      <button
                        onClick={() => setVideoModal(video)}
                        className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <div className="flex size-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">
                          <Play className="size-5 pl-0.5" />
                        </div>
                      </button>
                      <div className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-xs text-white">
                        {video.duration}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="mb-1 flex items-center gap-2">
                          <Video className="size-3.5 text-red-500" />
                          <span className="text-xs text-muted-foreground">{video.channel}</span>
                        </div>
                        <h3 className="font-bold text-foreground leading-snug">{video.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{video.description}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {video.tags.map(tag => (
                            <span key={tag} className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => setVideoModal(video)}
                          className="flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white shadow transition-all hover:scale-105 active:scale-95"
                        >
                          <Play className="size-3.5" /> Watch
                        </button>
                        <button
                          onClick={() => { setTab('packs'); startPack(matchedPack) }}
                          className={`flex items-center gap-1.5 rounded-xl bg-gradient-to-r ${matchedPack.color} px-4 py-2 text-sm font-bold text-white shadow transition-all hover:scale-105 active:scale-95`}
                        >
                          {matchedPack.icon} Start Pack {matchedPack.id}
                        </button>
                        <a
                          href={`https://www.youtube.com/watch?v=${video.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 rounded-xl border border-muted px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-muted"
                        >
                          <ExternalLink className="size-3" /> YouTube
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── YouTube Video Modal ────────────────────────────────────────────── */}
      <AnimatePresence>
        {videoModal && (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setVideoModal(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-card shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setVideoModal(null)}
                className="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
              >
                <X className="size-4" />
              </button>

              {/* Embedded player */}
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${videoModal.id}?autoplay=1&rel=0`}
                  title={videoModal.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>

              {/* Footer */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-foreground">{videoModal.title}</h3>
                    <p className="text-sm text-muted-foreground">{videoModal.channel}</p>
                  </div>
                  <button
                    onClick={() => {
                      const pack = packs[videoModal.packIdx]
                      setVideoModal(null)
                      setTab('packs')
                      startPack(pack)
                    }}
                    className={`shrink-0 flex items-center gap-2 rounded-xl bg-gradient-to-r ${packs[videoModal.packIdx].color} px-5 py-2.5 text-sm font-bold text-white shadow transition-all hover:scale-105`}
                  >
                    <Headphones className="size-4" />
                    Start Matching Quiz
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
