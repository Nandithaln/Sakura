import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SakuraJLPT - Japanese Learning',
    short_name: 'SakuraJLPT',
    description: 'Learn JLPT grammar, vocabulary, and kanji the kawaii way with SakuraJLPT — lessons, flashcards, quizzes, and progress tracking.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fef1f5',
    theme_color: '#f7c5d9',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/sakura-cat.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
