/**
 * Audio utilities for Japanese pronunciation using Google Translate TTS
 * Proxied through our backend API to bypass CORS restrictions
 */

/**
 * Get TTS audio URL from our backend API
 * This proxies through Google Translate to bypass CORS
 */
export function getAudioUrl(text: string): string {
  const encodedText = encodeURIComponent(text)
  return `/api/tts?text=${encodedText}`
}

/**
 * Play Japanese audio from text using Google Translate TTS
 */
export async function speakJapanese(text: string): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const audio = new Audio(getAudioUrl(text))
      audio.onended = () => resolve()
      audio.onerror = () => reject(new Error('Failed to play audio'))
      audio.play().catch(reject)
    } catch (error) {
      reject(error)
    }
  })
}

/**
 * Stop speech - for consistency with Web Speech API
 */
export function stopSpeech(): void {
  // Google Translate doesn't have a built-in cancel, but we could implement audio pausing
  // This is kept for API compatibility
}

/**
 * Check if speech is supported (always true for Google Translate)
 */
export function isSpeechSupported(): boolean {
  return true
}

/**
 * Play audio from URL
 */
export async function playAudio(audioUrl: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const audio = new Audio(audioUrl)
    audio.onended = () => resolve()
    audio.onerror = () => reject(new Error('Failed to play audio'))
    audio.play().catch(reject)
  })
}

/**
 * Stop audio playback
 */
export function stopAudio(audio?: HTMLAudioElement) {
  if (audio) {
    audio.pause()
    audio.currentTime = 0
  }
}

export type AudioPlaybackState = 'idle' | 'playing' | 'paused'

export class AudioPlayer {
  private audio: HTMLAudioElement | null = null
  private state: AudioPlaybackState = 'idle'

  constructor() {
    this.audio = new Audio()
  }

  async loadAndPlay(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.audio) {
        this.audio = new Audio()
      }

      this.audio.onended = () => {
        this.state = 'idle'
        resolve()
      }

      this.audio.onerror = () => {
        this.state = 'idle'
        reject(new Error('Failed to load audio'))
      }

      this.audio.src = url
      this.state = 'playing'
      this.audio.play().catch(reject)
    })
  }

  pause(): void {
    if (this.audio && this.state === 'playing') {
      this.audio.pause()
      this.state = 'paused'
    }
  }

  resume(): void {
    if (this.audio && this.state === 'paused') {
      this.audio.play()
      this.state = 'playing'
    }
  }

  stop(): void {
    if (this.audio) {
      this.audio.pause()
      this.audio.currentTime = 0
      this.state = 'idle'
    }
  }

  getState(): AudioPlaybackState {
    return this.state
  }
}
