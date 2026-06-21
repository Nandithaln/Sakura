'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

type CatMood = 'happy' | 'excited' | 'encouraging' | 'celebrating' | 'sleeping'

type CatMessage = {
  mood: CatMood
  message: string
  duration?: number
}

const messages: Record<CatMood, string[]> = {
  happy: [
    "にゃー! Keep up the great work! 🌸",
    "You're blooming beautifully! 🌺",
    "Study time is the best time! ✨",
  ],
  excited: [
    "Wow! You're on fire today! 🔥",
    "Amazing progress, friend! 🎉",
    "Look at you go! すごい! 🌟",
  ],
  encouraging: [
    "Don't give up! Every step counts! 💪",
    "You can do it! I believe in you! ❤️",
    "がんばって! Keep pushing forward! 🌱",
  ],
  celebrating: [
    "Yatta! Perfect score! 🎊",
    "You're a superstar! ⭐",
    "Incredible work! So proud! 🏆",
  ],
  sleeping: [
    "Time for a break? 😴",
    "Rest well, study well! 💤",
    "Sweet dreams of kanji! 🌙",
  ],
}

const animations: Record<CatMood, any> = {
  happy: {
    animate: { 
      y: [0, -10, 0],
      rotate: [-2, 2, -2],
    },
    transition: { 
      duration: 2, 
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
  excited: {
    animate: { 
      scale: [1, 1.1, 1],
      rotate: [-5, 5, -5],
    },
    transition: { 
      duration: 0.5, 
      repeat: 3,
      ease: 'easeInOut',
    },
  },
  encouraging: {
    animate: { 
      x: [-5, 5, -5],
    },
    transition: { 
      duration: 0.3, 
      repeat: 4,
      ease: 'easeInOut',
    },
  },
  celebrating: {
    animate: { 
      rotate: [0, -15, 15, -15, 15, 0],
      scale: [1, 1.2, 1.2, 1.2, 1.2, 1],
    },
    transition: { 
      duration: 1, 
      ease: 'easeInOut',
    },
  },
  sleeping: {
    animate: { 
      y: [0, -3, 0],
      opacity: [1, 0.8, 1],
    },
    transition: { 
      duration: 3, 
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export function AnimatedCat({ 
  onInteract,
  triggerMood,
}: { 
  onInteract?: () => void
  triggerMood?: CatMessage | null
}) {
  const [currentMessage, setCurrentMessage] = useState<CatMessage | null>(null)
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (triggerMood) {
      setCurrentMessage(triggerMood)
      const timer = setTimeout(() => {
        setCurrentMessage(null)
      }, triggerMood.duration || 4000)
      return () => clearTimeout(timer)
    }
  }, [triggerMood])

  const handleClick = () => {
    setClicks(c => c + 1)
    
    const moods: CatMood[] = ['happy', 'excited', 'encouraging']
    const mood = moods[clicks % moods.length]
    const messageList = messages[mood]
    const randomMessage = messageList[Math.floor(Math.random() * messageList.length)]
    
    setCurrentMessage({
      mood,
      message: randomMessage,
      duration: 3000,
    })
    
    setTimeout(() => setCurrentMessage(null), 3000)
    onInteract?.()
  }

  const currentMood = currentMessage?.mood || 'happy'
  const animation = animations[currentMood]

  return (
    <div className="relative">
      <motion.div
        className="relative cursor-pointer"
        onClick={handleClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        {...animation}
      >
        <span className="animate-glow-pulse pointer-events-none absolute inset-0 -z-10 m-auto size-48 rounded-full bg-primary/30 blur-3xl" />
        <Image
          src="/sakura-cat.png"
          alt="SakuraJLPT cat mascot"
          width={240}
          height={240}
          priority
          className="drop-shadow-xl"
        />
      </motion.div>

      <AnimatePresence>
        {currentMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="glass-strong absolute -top-8 left-1/2 z-50 w-64 -translate-x-1/2 rounded-2xl p-4 shadow-xl"
          >
            <button
              onClick={(e) => {
                e.stopPropagation()
                setCurrentMessage(null)
              }}
              className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-foreground/10 text-foreground/60 hover:bg-foreground/20"
              aria-label="Close message"
            >
              <X className="size-3.5" />
            </button>
            <p className="text-heading text-center text-sm font-semibold text-foreground">
              {currentMessage.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
