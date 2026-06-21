'use client'

import { motion } from 'framer-motion'
import {
  Sprout,
  Flame,
  Crown,
  Layers,
  Trophy,
  Sunrise,
  Moon,
  Flower2,
  Rocket,
  Lock,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const icons: Record<string, LucideIcon> = {
  sprout: Sprout,
  flame: Flame,
  crown: Crown,
  layers: Layers,
  trophy: Trophy,
  sunrise: Sunrise,
  moon: Moon,
  flower: Flower2,
  rocket: Rocket,
}

export function AchievementBadge({
  name,
  desc,
  icon,
  unlocked,
  index = 0,
}: {
  name: string
  desc: string
  icon: string
  unlocked: boolean
  index?: number
}) {
  const Icon = unlocked ? icons[icon] ?? Trophy : Lock

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className={cn(
        'glass flex flex-col items-center gap-2 rounded-3xl p-5 text-center',
        !unlocked && 'opacity-60 grayscale',
      )}
    >
      <span
        className={cn(
          'grid size-14 place-items-center rounded-2xl',
          unlocked ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground',
        )}
      >
        <Icon className="size-7" />
      </span>
      <p className="text-heading text-sm font-bold text-foreground">{name}</p>
      <p className="text-xs leading-relaxed text-muted-foreground">{desc}</p>
    </motion.div>
  )
}
