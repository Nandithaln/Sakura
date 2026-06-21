import { PageHeader } from '@/components/page-header'
import { FlashcardDeck } from '@/components/flashcard-deck'

export default function FlashcardsPage() {
  return (
    <div>
      <PageHeader
        title="Flashcards"
        subtitle="Flip through your vocabulary deck. See the Japanese word, then tap to reveal its reading and meaning."
      />
      <FlashcardDeck />
    </div>
  )
}
