'use client'

import { useState } from 'react'
import { Volume2, Loader } from 'lucide-react'
import { speakJapanese, stopSpeech } from '@/lib/audio'
import { cn } from '@/lib/utils'

interface AudioButtonProps {
  text: string
  className?: string
  variant?: 'icon' | 'button'
  size?: 'sm' | 'md'
}

export function AudioButton({ 
  text, 
  className,
  variant = 'icon',
  size = 'md',
}: AudioButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  function handlePlay() {
    if (isPlaying) return
    
    setIsPlaying(true)
    speakJapanese(text)
      .then(() => {
        setIsPlaying(false)
      })
      .catch(() => {
        setIsPlaying(false)
      })
  }

  function handleStop() {
    stopSpeech()
    setIsPlaying(false)
  }

  const iconSize = size === 'sm' ? 'size-3.5' : 'size-4'
  const padding = size === 'sm' ? 'p-1.5' : 'p-2'

  if (variant === 'icon') {
    return (
      <button
        onClick={isPlaying ? handleStop : handlePlay}
        disabled={false}
        className={cn(
          'rounded-full transition-all hover:scale-110 active:scale-95',
          padding,
          isPlaying 
            ? 'bg-primary/20 text-primary' 
            : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary',
          className
        )}
        title="Click to hear pronunciation"
      >
        {isPlaying ? (
          <Loader className={cn(iconSize, 'animate-spin')} />
        ) : (
          <Volume2 className={iconSize} />
        )}
      </button>
    )
  }

  return (
    <button
      onClick={isPlaying ? handleStop : handlePlay}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all',
        isPlaying
          ? 'bg-primary/20 text-primary'
          : 'bg-primary/10 text-primary hover:bg-primary/20',
        className
      )}
    >
      {isPlaying ? (
        <>
          <Loader className="size-3 animate-spin" />
          Playing...
        </>
      ) : (
        <>
          <Volume2 className="size-3" />
          Hear it
        </>
      )}
    </button>
  )
}
