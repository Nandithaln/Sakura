'use client'

import { useEffect, useState } from 'react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { motion } from 'framer-motion'
import { xpHistory, lessonsPerWeek, streakData, achievements as staticAchievements } from '@/lib/data'
import { AchievementBadge } from '@/components/achievement-badge'
import { getUserProgress } from '@/lib/storage'
import { cn } from '@/lib/utils'

const heatColors = [
  'bg-muted',
  'bg-primary/25',
  'bg-primary/45',
  'bg-primary/70',
  'bg-primary',
]

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function ProgressView() {
  const [userProgress, setUserProgress] = useState<ReturnType<typeof getUserProgress> | null>(null)
  
  useEffect(() => {
    setUserProgress(getUserProgress())
  }, [])
  
  if (!userProgress) {
    return <div>Loading...</div>
  }
  
  const achievements = staticAchievements.map(a => ({
    ...a,
    unlocked: userProgress.achievements.includes(a.name),
  }))

  // Calculate sliding 7-day daily XP history dynamically
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const dynamicXpHistory = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const dateStr = d.toISOString().split('T')[0]
    const dayName = dayNames[d.getDay()]
    const entry = userProgress.xpHistory?.find(h => h.date === dateStr)
    return {
      day: dayName,
      xp: entry ? entry.xp : 0
    }
  })

  // Calculate dynamic lessons blocks progress
  const lessonGroups = [
    { name: 'L26-30', range: [26, 27, 28, 29, 30] },
    { name: 'L31-35', range: [31, 32, 33, 34, 35] },
    { name: 'L36-40', range: [36, 37, 38, 39, 40] },
    { name: 'L41-45', range: [41, 42, 43, 44, 45] },
    { name: 'L46-50', range: [46, 47, 48, 49, 50] },
  ]
  const dynamicLessonsCompleted = lessonGroups.map(group => {
    const totalProgress = group.range.reduce((sum, id) => sum + (userProgress.lessonProgress[id] || 0), 0)
    const averageProgress = Math.round(totalProgress / group.range.length)
    return {
      group: group.name,
      progress: averageProgress
    }
  })

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* XP growth */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-6"
        >
          <h2 className="text-heading mb-1 text-xl font-bold text-foreground">XP growth</h2>
          <p className="mb-4 text-sm text-muted-foreground">Experience earned this week</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dynamicXpHistory} margin={{ left: -20, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="xpFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis tickLine={false} axisLine={false} stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--popover)',
                    border: '1px solid var(--border)',
                    borderRadius: 16,
                    color: 'var(--popover-foreground)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="xp"
                  stroke="var(--chart-1)"
                  strokeWidth={3}
                  fill="url(#xpFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Lessons completed */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-6"
        >
          <h2 className="text-heading mb-1 text-xl font-bold text-foreground">Course Progress</h2>
          <p className="mb-4 text-sm text-muted-foreground">Average completion per lesson block (%)</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dynamicLessonsCompleted} margin={{ left: -20, right: 8, top: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="group" tickLine={false} axisLine={false} stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis tickLine={false} axisLine={false} stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  cursor={{ fill: 'var(--muted)' }}
                  contentStyle={{
                    background: 'var(--popover)',
                    border: '1px solid var(--border)',
                    borderRadius: 16,
                    color: 'var(--popover-foreground)',
                  }}
                />
                <Bar dataKey="progress" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Streak heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass rounded-3xl p-6"
      >
        <h2 className="text-heading mb-1 text-xl font-bold text-foreground">Streak calendar</h2>
        <p className="mb-5 text-sm text-muted-foreground">Your last 12 weeks of study</p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          <div className="flex flex-col justify-between py-0.5 text-[10px] text-muted-foreground">
            {days.map((d) => (
              <span key={d} className="h-3.5 leading-3.5">
                {d}
              </span>
            ))}
          </div>
          <div className="flex gap-1.5">
            {streakData.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1.5">
                {week.map((level, di) => (
                  <span
                    key={di}
                    title={`Intensity ${level}`}
                    className={cn('size-3.5 rounded-[4px]', heatColors[level])}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <span>Less</span>
          {heatColors.map((c, i) => (
            <span key={i} className={cn('size-3 rounded-[3px]', c)} />
          ))}
          <span>More</span>
        </div>
      </motion.div>

      {/* Achievement badges */}
      <section>
        <h2 className="text-heading mb-4 text-2xl font-bold text-foreground">Achievement badges</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {achievements.map((a, i) => (
            <AchievementBadge key={a.name} {...a} index={i} />
          ))}
        </div>
      </section>
    </div>
  )
}
