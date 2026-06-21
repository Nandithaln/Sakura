import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Nunito, Quicksand } from 'next/font/google'
import './globals.css'
import { AppShell } from '@/components/app-shell'
import { PWALifecycle } from '@/components/pwa-lifecycle'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const nunito = Nunito({
  variable: '--font-nunito',
  subsets: ['latin'],
})
const quicksand = Quicksand({
  variable: '--font-quicksand',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'SakuraJLPT — Cute Japanese Learning',
  description:
    'Learn JLPT grammar, vocabulary, and kanji the kawaii way with SakuraJLPT — lessons, flashcards, quizzes, and progress tracking.',
  generator: 'v0.app',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'SakuraJLPT',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#f7c5d9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable} ${quicksand.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <PWALifecycle />
        <AppShell>{children}</AppShell>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
