'use client'

import { useEffect, useState, useRef } from 'react'

export function LoadingScreen({ duration = 1000 }) {
  const [visible, setVisible] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Background Audio engine playing the extracted audio in sync
    const audio = new Audio('/loading-audio.mp3')
    audio.loop = true
    audio.volume = 0.5

    const playAudio = () => {
      audio.play().catch((err) => {
        // Quiet log since browsers block initial autoplay
        console.log('Audio autoplay blocked initially, waiting for interaction:', err)
      })
    }

    // Attempt playback immediately
    playAudio()

    // Fallback listeners to resume audio on user interaction
    window.addEventListener('click', playAudio)
    window.addEventListener('keydown', playAudio)

    // Hide loader after duration if positive
    if (duration > 0) {
      const timer = setTimeout(() => {
        setVisible(false)
      }, duration)

      return () => {
        clearTimeout(timer)
        window.removeEventListener('click', playAudio)
        window.removeEventListener('keydown', playAudio)
        audio.pause()
      }
    }

    return () => {
      window.removeEventListener('click', playAudio)
      window.removeEventListener('keydown', playAudio)
      audio.pause()
    }
  }, [duration])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black select-none">
      <video
        ref={videoRef}
        src="/loading-screen.mp4"
        autoPlay
        loop
        muted // Muted to guarantee immediate autoplay on all browsers without popup blockages
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-50 pointer-events-none"
      />
    </div>
  )
}
