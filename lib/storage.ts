// Local storage utilities for user data persistence

export type UserProgress = {
  lessonsCompleted: number[]
  xp: number
  streak: number
  lastStudyDate: string | null
  achievements: string[]
  lessonProgress: Record<number, number>
  flashcardReviews: Record<string, SRSCard>
  quizScores: Record<number, number[]>
  xpHistory: { date: string; xp: number }[]
}

export type SRSCard = {
  word: string
  easeFactor: number
  interval: number
  repetitions: number
  nextReview: string
  lastReview: string | null
}

const STORAGE_KEY = 'sakura_jlpt_user_data_v2'

const defaultUserProgress: UserProgress = {
  lessonsCompleted: [],
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  achievements: [],
  lessonProgress: {},
  flashcardReviews: {},
  quizScores: {},
  xpHistory: [],
}

export function getUserProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultUserProgress
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultUserProgress
    return JSON.parse(stored)
  } catch {
    return defaultUserProgress
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    // Dispatch custom event for same-window updates
    window.dispatchEvent(new Event('userProgressUpdate'))
  } catch (e) {
    console.error('Failed to save user progress:', e)
  }
}

export function updateLessonProgress(lessonId: number, progress: number): void {
  const data = getUserProgress()
  data.lessonProgress[lessonId] = progress
  
  if (progress === 100 && !data.lessonsCompleted.includes(lessonId)) {
    data.lessonsCompleted.push(lessonId)
    data.xp += 100
  }
  
  updateStreak(data)
  saveUserProgress(data)
}

export function addXP(amount: number): void {
  const data = getUserProgress()
  data.xp += amount
  
  // Track daily XP history
  const today = new Date().toISOString().split('T')[0]
  if (!data.xpHistory) {
    data.xpHistory = []
  }
  const existingDay = data.xpHistory.find(h => h.date === today)
  if (existingDay) {
    existingDay.xp += amount
  } else {
    data.xpHistory.push({ date: today, xp: amount })
  }
  // Keep only the last 30 days of history
  if (data.xpHistory.length > 30) {
    data.xpHistory.shift()
  }

  updateStreak(data)
  saveUserProgress(data)
}

export function unlockAchievement(achievementName: string): void {
  const data = getUserProgress()
  if (!data.achievements.includes(achievementName)) {
    data.achievements.push(achievementName)
    data.xp += 50
    saveUserProgress(data)
  }
}

function updateStreak(data: UserProgress): void {
  const today = new Date().toISOString().split('T')[0]
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
  
  if (data.lastStudyDate === yesterday) {
    data.streak += 1
  } else if (data.lastStudyDate !== today) {
    data.streak = 1
  }
  
  data.lastStudyDate = today
  
  // Check for streak achievements
  if (data.streak >= 7 && !data.achievements.includes('7 Day Streak')) {
    unlockAchievement('7 Day Streak')
  }
}

// Spaced Repetition System (SM-2 Algorithm)
export function getSRSCard(word: string): SRSCard {
  const data = getUserProgress()
  return data.flashcardReviews[word] || {
    word,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: new Date().toISOString(),
    lastReview: null,
  }
}

export function updateSRSCard(word: string, quality: number): void {
  // quality: 0-5 (0=complete blackout, 5=perfect response)
  const data = getUserProgress()
  const card = getSRSCard(word)
  
  if (quality >= 3) {
    if (card.repetitions === 0) {
      card.interval = 1
    } else if (card.repetitions === 1) {
      card.interval = 6
    } else {
      card.interval = Math.round(card.interval * card.easeFactor)
    }
    card.repetitions += 1
  } else {
    card.repetitions = 0
    card.interval = 1
  }
  
  card.easeFactor = Math.max(1.3, card.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))
  
  const nextDate = new Date()
  nextDate.setDate(nextDate.getDate() + card.interval)
  card.nextReview = nextDate.toISOString()
  card.lastReview = new Date().toISOString()
  
  data.flashcardReviews[word] = card
  saveUserProgress(data)
  
  // Check for flashcard achievement
  const reviewCount = Object.keys(data.flashcardReviews).length
  if (reviewCount >= 500 && !data.achievements.includes('Flashcard Pro')) {
    unlockAchievement('Flashcard Pro')
  }
}

export function getDueFlashcards(allCards: { word: string; reading: string; meaning: string }[]): typeof allCards {
  const data = getUserProgress()
  const now = new Date().toISOString()
  
  return allCards.filter(card => {
    const srsCard = data.flashcardReviews[card.word]
    if (!srsCard) return true // New cards are always due
    return srsCard.nextReview <= now
  })
}

export function saveQuizScore(lessonId: number, score: number, total: number): void {
  const data = getUserProgress()
  if (!data.quizScores[lessonId]) {
    data.quizScores[lessonId] = []
  }
  
  const percentage = Math.round((score / total) * 100)
  data.quizScores[lessonId].push(percentage)
  
  // Award XP based on score
  data.xp += Math.round((score / total) * 50)
  
  // Check for perfect score achievement
  if (percentage === 100) {
    const perfectScores = Object.values(data.quizScores).flat().filter(s => s === 100).length
    if (perfectScores >= 10 && !data.achievements.includes('Quiz Champion')) {
      unlockAchievement('Quiz Champion')
    }
  }
  
  updateStreak(data)
  saveUserProgress(data)
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
