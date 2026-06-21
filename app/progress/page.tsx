import { PageHeader } from '@/components/page-header'
import { ProgressView } from '@/components/progress-view'

export default function ProgressPage() {
  return (
    <div>
      <PageHeader
        title="Progress"
        subtitle="Watch your Japanese bloom. Track XP growth, lessons completed, your study streak, and the badges you have earned."
      />
      <ProgressView />
    </div>
  )
}
