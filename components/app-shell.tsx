'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import {
  LayoutDashboard,
  BookOpenText,
  Layers,
  Brain,
  Headphones,
  TrendingUp,
  Settings,
  Menu,
  X,
  Flame,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { SakuraPetals } from '@/components/sakura-petals'
import { getUserProgress } from '@/lib/storage'

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/lessons', label: 'Lessons', icon: BookOpenText },
  { href: '/flashcards', label: 'Flashcards', icon: Layers },
  { href: '/quiz', label: 'Quiz', icon: Brain },
  { href: '/choukai', label: 'Choukai', icon: Headphones },
  { href: '/progress', label: 'Progress', icon: TrendingUp },
  { href: '/settings', label: 'Settings', icon: Settings },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname.startsWith(href)
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [userProgress, setUserProgress] = useState<ReturnType<typeof getUserProgress> | null>(null)
  
  useEffect(() => {
    setUserProgress(getUserProgress())
    
    // Listen for storage changes to update stats
    const handleStorage = () => {
      setUserProgress(getUserProgress())
    }
    
    window.addEventListener('storage', handleStorage)
    // Also listen for custom events from same window
    window.addEventListener('userProgressUpdate', handleStorage)
    
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('userProgressUpdate', handleStorage)
    }
  }, [])

  return (
    <div className="app-bg relative min-h-dvh">
      <SakuraPetals />

      {/* Mobile top bar */}
      <header className="glass sticky top-0 z-40 flex items-center justify-between px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/sakura-cat.png" alt="" width={36} height={36} className="rounded-full" />
          <span className="text-heading text-lg font-bold text-primary">SakuraJLPT</span>
        </Link>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </header>

      <div className="relative z-10 flex">
        {/* Sidebar */}
        <aside
          className={cn(
            'glass-strong fixed inset-y-0 left-0 z-50 flex w-72 flex-col gap-2 p-5 transition-transform duration-300 lg:translate-x-0',
            open ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="mb-4 flex items-center gap-3 px-2"
          >
            <Image
              src="/sakura-cat.png"
              alt=""
              width={48}
              height={48}
              className="animate-float-soft rounded-full"
            />
            <div className="leading-tight">
              <p className="text-heading text-xl font-bold text-primary">SakuraJLPT</p>
              <p className="text-xs text-muted-foreground">Learn Japanese, the cute way</p>
            </div>
          </Link>

          <nav className="flex flex-col gap-1.5">
            {nav.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all',
                    active
                      ? 'bg-primary text-primary-foreground shadow-[0_8px_24px_-6px_var(--primary)]'
                      : 'text-foreground/70 hover:bg-primary/10 hover:text-primary',
                  )}
                >
                  <item.icon className="size-5 shrink-0" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="glass mt-auto rounded-3xl p-4">
            <div className="flex items-center gap-2 text-secondary-foreground">
              <span className="grid size-9 place-items-center rounded-full bg-primary/15 text-primary">
                <Flame className="size-5" />
              </span>
              <div className="leading-tight">
                <p className="text-heading text-lg font-bold text-foreground">
                  {userProgress?.streak || 0} days
                </p>
                <p className="text-xs text-muted-foreground">Current streak — keep it up!</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Backdrop on mobile */}
        {open && (
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          />
        )}

        {/* Main content */}
        <main className="min-h-dvh w-full px-4 py-6 sm:px-6 lg:ml-72 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
