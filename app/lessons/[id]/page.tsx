'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, BookOpen, Lightbulb, ListChecks, Languages, Book, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import { getLesson, lessonPdfPages } from '@/lib/data'
import { FlipCard } from '@/components/flip-card'
import { QuizRunner } from '@/components/quiz-runner'
import { AudioButton } from '@/components/audio-button'
import { updateLessonProgress } from '@/lib/storage'

export default function LessonDetailPage() {
  const params = useParams()
  const id = Number(params.id)
  const lesson = getLesson(id)
  
  const pdfPages = lessonPdfPages[id] || []
  const [activePdfPage, setActivePdfPage] = useState<number>(pdfPages[0] || 1)

  useEffect(() => {
    if (pdfPages.length > 0 && !pdfPages.includes(activePdfPage)) {
      setActivePdfPage(pdfPages[0])
    }
  }, [id, pdfPages, activePdfPage])

  useEffect(() => {
    // Mark lesson as started (20% progress) when viewed
    updateLessonProgress(id, 20)
    
    // Simulate reading progress - mark as 50% after some time
    const timer = setTimeout(() => {
      updateLessonProgress(id, 50)
    }, 5000)
    
    return () => clearTimeout(timer)
  }, [id])
  
  if (!lesson) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-foreground">Lesson not found</h2>
        <Link href="/lessons" className="text-primary hover:underline mt-4 inline-block">
          Back to lessons
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <Link
        href="/lessons"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to lessons
      </Link>

      {/* Header */}
      <section className="glass-strong rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-heading grid size-14 place-items-center rounded-3xl bg-primary text-xl font-bold text-primary-foreground">
            {lesson.id}
          </span>
          <span className="rounded-full bg-accent/50 px-3 py-1 text-xs font-semibold text-accent-foreground">
            {lesson.level}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
          <div>
            <h1 className="text-heading text-4xl font-bold text-foreground flex items-center gap-3">
              {lesson.title}
              <AudioButton text={lesson.title} variant="icon" />
            </h1>
            <p className="text-lg text-muted-foreground mt-1">
              {lesson.reading} · {lesson.meaning}
            </p>
          </div>
        </div>
      </section>

      {/* Book Reference PDF Pages */}
      {pdfPages.length > 0 && (
        <section className="glass rounded-[2rem] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-heading flex items-center gap-2 text-xl font-bold text-foreground">
                <Book className="size-5 text-primary" /> Textbook Pages Reference
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Minna no Nihongo II (Translation & Grammatical Notes)
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
              {pdfPages.map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setActivePdfPage(pageNum)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                    activePdfPage === pageNum
                      ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/20'
                      : 'bg-accent/40 hover:bg-accent/60 text-foreground/80'
                  }`}
                >
                  Page {pageNum}
                </button>
              ))}
            </div>
          </div>
          
          <div className="relative aspect-[3/4.2] max-w-sm sm:max-w-md mx-auto overflow-hidden rounded-2xl bg-muted/20 border border-border/50 flex items-center justify-center group shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/pdf_preview/page_${activePdfPage}.jpg`}
              alt={`Minna no Nihongo Page ${activePdfPage}`}
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
            
            {/* Quick Navigation overlay on image hover */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-background/0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">Page {activePdfPage} of 191</span>
              <a
                href={`/pdf_preview/page_${activePdfPage}.jpg`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Open original <ExternalLink className="size-3" />
              </a>
            </div>

            {/* Left/Right buttons */}
            <button
              onClick={() => {
                const curIdx = pdfPages.indexOf(activePdfPage)
                if (curIdx > 0) setActivePdfPage(pdfPages[curIdx - 1])
              }}
              disabled={pdfPages.indexOf(activePdfPage) === 0}
              className="absolute left-2 top-1/2 -translate-y-1/2 size-8 rounded-full bg-background/85 hover:bg-background border border-border flex items-center justify-center shadow-sm disabled:opacity-30 disabled:pointer-events-none transition-all"
            >
              <ChevronLeft className="size-4" />
            </button>
            
            <button
              onClick={() => {
                const curIdx = pdfPages.indexOf(activePdfPage)
                if (curIdx < pdfPages.length - 1) setActivePdfPage(pdfPages[curIdx + 1])
              }}
              disabled={pdfPages.indexOf(activePdfPage) === pdfPages.length - 1}
              className="absolute right-2 top-1/2 -translate-y-1/2 size-8 rounded-full bg-background/85 hover:bg-background border border-border flex items-center justify-center shadow-sm disabled:opacity-30 disabled:pointer-events-none transition-all"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </section>
      )}

      {/* Grammar + meaning */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <h2 className="text-heading mb-3 flex items-center gap-2 text-xl font-bold text-foreground">
            <BookOpen className="size-5 text-primary" /> Grammar explanation
          </h2>
          <p className="leading-relaxed text-foreground/80">{lesson.summary}</p>
        </div>
        <div className="glass rounded-3xl p-6">
          <h2 className="text-heading mb-3 flex items-center gap-2 text-xl font-bold text-foreground">
            <Lightbulb className="size-5 text-primary" /> Meaning
          </h2>
          <p className="leading-relaxed text-foreground/80">
            <span className="font-bold text-primary">{lesson.title}</span> conveys the idea of{' '}
            <span className="font-semibold">{lesson.meaning}</span>. It is a common N4-level pattern
            tested in both reading and listening sections.
          </p>
        </div>
      </section>

      {/* Usage rules */}
      <section className="glass rounded-3xl p-6">
        <h2 className="text-heading mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
          <ListChecks className="size-5 text-primary" /> Usage rules
        </h2>
        <ul className="space-y-3">
          {lesson.usage.map((rule, i) => (
            <li key={i} className="flex gap-3 text-foreground/80">
              <span className="text-heading mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/12 text-xs font-bold text-primary">
                {i + 1}
              </span>
              <span className="leading-relaxed">{rule}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Examples */}
      <section>
        <h2 className="text-heading mb-4 flex items-center gap-2 text-2xl font-bold text-foreground">
          <Languages className="size-6 text-primary" /> Example sentences
        </h2>
        <div className="grid gap-4">
          {lesson.examples.map((ex, i) => (
            <div key={i} className="glass rounded-3xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="text-heading text-xl font-bold text-foreground">{ex.jp}</p>
                  <p className="text-sm italic text-muted-foreground">{ex.romaji}</p>
                  <p className="mt-1 text-foreground/80">{ex.en}</p>
                </div>
                <AudioButton text={ex.jp} variant="icon" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vocabulary */}
      <section>
        <h2 className="text-heading mb-4 text-2xl font-bold text-foreground">Vocabulary list</h2>
        <div className="glass overflow-hidden rounded-3xl max-h-96 overflow-y-auto border border-border/50">
          <ul className="divide-y divide-border">
            {lesson.vocab.map((v) => (
              <li key={v.word} className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-accent/10 transition-colors">
                <div className="flex items-baseline gap-3">
                  <span className="text-heading text-2xl font-bold text-foreground">{v.word}</span>
                  <span className="text-sm text-muted-foreground">{v.reading}</span>
                  <AudioButton text={v.word} variant="icon" size="sm" />
                </div>
                <span className="text-sm font-semibold text-foreground/80">{v.meaning}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Flashcards */}
      <section className="glass rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-heading text-2xl font-bold text-foreground">Vocabulary Flashcards</h2>
            <p className="text-sm text-muted-foreground">Practice vocabulary cards with interactive deck</p>
          </div>
          <Link
            href={`/lessons/${lesson.id}/flashcards`}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-2xl bg-primary text-primary-foreground hover:bg-primary/95 transition-all shadow-sm shadow-primary/20 hover:scale-[1.02] transform"
          >
            Start Practice Deck <BookOpen className="size-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lesson.vocab.slice(0, 3).map((v) => (
            <FlipCard key={v.word} {...v} />
          ))}
        </div>
        
        {lesson.vocab.length > 3 && (
          <p className="text-center mt-6 text-sm text-muted-foreground">
            And {lesson.vocab.length - 3} more vocabulary words in this lesson.{' '}
            <Link href={`/lessons/${lesson.id}/flashcards`} className="text-primary font-semibold hover:underline">
              Practice all flashcards in full-screen deck &rarr;
            </Link>
          </p>
        )}
      </section>

      {/* Quiz */}
      <section className="glass rounded-[2rem] p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-heading text-2xl font-bold text-foreground">Lesson Quiz</h2>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary">
            {lesson.quiz.length} Questions
          </span>
        </div>
        <QuizRunner questions={lesson.quiz} lessonId={lesson.id} />
      </section>
    </div>
  )
}
