'use client'

import { useEffect, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { getUserProgress, resetProgress } from '@/lib/storage'
import { RotateCcw, Download, Upload, Trash2 } from 'lucide-react'

export default function SettingsPage() {
  const [userProgress, setUserProgress] = useState<ReturnType<typeof getUserProgress> | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)
  
  useEffect(() => {
    setUserProgress(getUserProgress())
  }, [])
  
  const handleReset = () => {
    if (showConfirm) {
      resetProgress()
      setUserProgress(getUserProgress())
      setShowConfirm(false)
      window.location.href = '/'
    } else {
      setShowConfirm(true)
    }
  }
  
  const handleExport = () => {
    const data = JSON.stringify(userProgress, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `sakura-jlpt-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
  }
  
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        localStorage.setItem('sakura_jlpt_user_data', JSON.stringify(data))
        setUserProgress(getUserProgress())
        window.dispatchEvent(new Event('userProgressUpdate'))
        alert('Data imported successfully!')
      } catch (err) {
        alert('Failed to import data. Please check the file format.')
      }
    }
    reader.readAsText(file)
  }
  
  if (!userProgress) {
    return <div>Loading...</div>
  }
  
  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Manage your learning data and preferences."
      />
      
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Stats Summary */}
        <section className="glass-strong rounded-3xl p-6">
          <h2 className="text-heading mb-4 text-xl font-bold text-foreground">Your Progress</h2>
          <div className="grid gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total XP:</span>
              <span className="font-bold text-foreground">{userProgress.xp.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Streak:</span>
              <span className="font-bold text-foreground">{userProgress.streak} days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Lessons Completed:</span>
              <span className="font-bold text-foreground">{userProgress.lessonsCompleted.length} / 25</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Achievements Unlocked:</span>
              <span className="font-bold text-foreground">{userProgress.achievements.length} / 9</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Flashcards Reviewed:</span>
              <span className="font-bold text-foreground">{Object.keys(userProgress.flashcardReviews).length}</span>
            </div>
          </div>
        </section>
        
        {/* Data Management */}
        <section className="glass-strong rounded-3xl p-6">
          <h2 className="text-heading mb-4 text-xl font-bold text-foreground">Data Management</h2>
          <div className="space-y-3">
            <button
              onClick={handleExport}
              className="flex w-full items-center gap-3 rounded-2xl bg-primary/10 px-5 py-3 text-sm font-semibold text-primary transition-transform hover:scale-[1.02]"
            >
              <Download className="size-5" />
              Export Progress Data
            </button>
            
            <label className="flex w-full cursor-pointer items-center gap-3 rounded-2xl bg-primary/10 px-5 py-3 text-sm font-semibold text-primary transition-transform hover:scale-[1.02]">
              <Upload className="size-5" />
              Import Progress Data
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
          </div>
        </section>
        
        {/* Danger Zone */}
        <section className="glass-strong rounded-3xl border-2 border-destructive/20 p-6">
          <h2 className="text-heading mb-2 text-xl font-bold text-destructive">Danger Zone</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Reset all your progress data. This action cannot be undone.
          </p>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 rounded-2xl bg-destructive/10 px-5 py-3 text-sm font-semibold text-destructive transition-transform hover:scale-[1.02]"
          >
            {showConfirm ? (
              <>
                <Trash2 className="size-5" />
                Click again to confirm reset
              </>
            ) : (
              <>
                <RotateCcw className="size-5" />
                Reset All Progress
              </>
            )}
          </button>
          {showConfirm && (
            <p className="mt-2 text-xs text-destructive">
              Are you sure? Click the button again to permanently delete all data.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
