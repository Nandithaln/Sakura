'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

export function StatCard({
  label,
  value,
  icon: Icon,
  index = 0,
}: {
  label: string
  value: string
  icon: LucideIcon
  index?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="glass flex items-center gap-4 rounded-3xl p-5"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
        <Icon className="size-6" />
      </span>
      <div className="leading-tight">
        <p className="text-heading text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </motion.div>
  )
}
