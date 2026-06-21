# 🌸 SakuraJLPT - Kawaii Japanese Learning App

A beautiful, interactive Japanese language learning application focused on JLPT N4 grammar with a cute aesthetic inspired by cherry blossoms and Japanese culture.

## ✨ Features

### 📚 Complete Learning System
- **25 Comprehensive Lessons** (Lessons 26-50) - Full JLPT N4 grammar patterns
- Each lesson includes:
  - Grammar explanations in English
  - Usage rules and examples
  - 3 example sentences (Japanese, Romaji, English)
  - 6 vocabulary words with readings
  - 4 quiz questions per lesson

### 🎴 Flashcard System with Spaced Repetition (SRS)
- **150+ vocabulary flashcards** from all lessons
- SM-2 algorithm for optimal learning intervals
- Interactive flip cards with rating system (Hard/Easy)
- Tracks review history and next review dates
- Only shows due cards for efficient studying

### 🎯 Interactive Quizzes
- Lesson-specific quizzes (4 questions each)
- General quiz mode with 20 random questions from all lessons
- Real-time feedback with visual indicators
- XP rewards for correct answers
- Progress tracking and score history

### 🐱 Animated Cat Mascot (Duolingo-style)
- Interactive Sakura cat character
- Multiple moods: happy, excited, encouraging, celebrating, sleeping
- Click to trigger different animations and messages
- Context-aware responses to user actions
- Smooth Framer Motion animations

### 📊 Progress Tracking
- **XP System**: Earn points for completing lessons and quizzes
- **Streak Counter**: Track daily study habits
- **Achievement Badges**: 9 unlockable achievements
- XP growth charts (weekly)
- Lessons completed bar chart
- 12-week streak heatmap
- Comprehensive statistics dashboard

### 💾 Local Storage & Data Management
- All progress saved in browser localStorage
- Export/Import progress data as JSON
- Settings page for data management
- Reset progress option
- Real-time sync across browser tabs

### 📱 PWA (Progressive Web App) Support
- Installable on mobile and desktop
- Offline support via service worker
- App manifest for standalone mode
- Optimized mobile experience
- iOS and Android compatible

### 🎨 Beautiful UI/UX
- Kawaii design with pastel pink/purple theme
- Glass morphism effects
- Smooth animations with Framer Motion
- Falling sakura petals background
- Responsive design (mobile-first)
- Dark mode support
- Accessibility features

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd sakura-jlpt

# Install dependencies
pnpm install
# or
npm install

# Run development server
pnpm dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
pnpm build
pnpm start
```

## 📁 Project Structure

```
sakura-jlpt/
├── app/
│   ├── lessons/
│   │   ├── [id]/
│   │   │   └── page.tsx          # Individual lesson detail page
│   │   └── page.tsx               # All lessons list
│   ├── flashcards/
│   │   └── page.tsx               # Flashcard deck with SRS
│   ├── quiz/
│   │   └── page.tsx               # Quiz mode
│   ├── progress/
│   │   └── page.tsx               # Progress tracking & stats
│   ├── settings/
│   │   └── page.tsx               # Data management & settings
│   ├── layout.tsx                 # Root layout with PWA config
│   ├── page.tsx                   # Dashboard home
│   ├── globals.css                # Global styles
│   └── manifest.ts                # PWA manifest config
├── components/
│   ├── animated-cat.tsx           # Interactive cat mascot
│   ├── app-shell.tsx              # Navigation & layout
│   ├── dashboard-view.tsx         # Home dashboard
│   ├── flashcard-deck.tsx         # SRS flashcard system
│   ├── flip-card.tsx              # Individual flashcard
│   ├── lesson-card.tsx            # Lesson preview card
│   ├── quiz-runner.tsx            # Quiz interface
│   ├── progress-view.tsx          # Charts & stats
│   ├── sakura-petals.tsx          # Animated background
│   ├── achievement-badge.tsx      # Achievement display
│   ├── stat-card.tsx              # Stats display
│   ├── page-header.tsx            # Page titles
│   ├── pwa-lifecycle.tsx          # PWA registration
│   └── ui/
│       └── button.tsx             # UI components
├── lib/
│   ├── data.ts                    # All lesson data (25 lessons)
│   ├── storage.ts                 # localStorage utilities & SRS
│   ├── utils.ts                   # Helper functions
│   └── pwa.ts                     # Service worker registration
├── public/
│   ├── sakura-cat.png             # Cat mascot image
│   ├── manifest.json              # PWA manifest
│   ├── sw.js                      # Service worker
│   └── icons/                     # App icons
└── package.json
```

## 🎓 Learning Features Explained

### Spaced Repetition System (SRS)
The app implements the SM-2 algorithm for optimal flashcard review:
- **Quality ratings**: Hard (2) and Easy (4)
- **Intervals**: 1 day → 6 days → gradually increasing
- **Ease factor**: Adjusts based on your performance
- **Due dates**: Only reviews cards that need attention

### XP & Progression System
- **Lesson completion**: 100 XP
- **Quiz correct answer**: 10 XP each
- **Quiz completion**: Up to 50 XP based on score
- **Achievement unlocks**: 50 XP each

### Achievement System
1. **First Lesson** - Complete your first lesson
2. **7 Day Streak** - Study 7 days in a row
3. **Grammar Master** - Finish 25 grammar points
4. **Flashcard Pro** - Review 500 cards
5. **Quiz Champion** - Score 100% on 10 quizzes
6. **Early Bird** - Study before 8 AM
7. **Night Owl** - Study after midnight
8. **Sakura Scholar** - Reach 5000 XP
9. **N3 Pioneer** - Unlock N3 level (future)

## 🛠️ Technologies Used

- **Framework**: Next.js 16 (App Router)
- **React**: 19
- **TypeScript**: 5.7
- **Styling**: Tailwind CSS 4.2
- **Animations**: Framer Motion 12
- **Charts**: Recharts 3
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **PWA**: Service Workers, Web Manifest
- **Storage**: Browser localStorage
- **Analytics**: Vercel Analytics

## 🎨 Design Philosophy

- **Kawaii Aesthetic**: Soft pastels, rounded corners, playful animations
- **Cherry Blossom Theme**: Pink/purple color palette with sakura motifs
- **Glass Morphism**: Translucent cards with backdrop blur
- **Smooth Interactions**: Framer Motion for delightful animations
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

## 📈 Future Enhancements

- [ ] Audio pronunciation for Japanese words
- [ ] More JLPT levels (N5, N3, N2, N1)
- [ ] User authentication & cloud sync
- [ ] Social features (leaderboards, challenges)
- [ ] Kanji learning section
- [ ] Writing practice
- [ ] Community-contributed content
- [ ] Mobile apps (iOS/Android)

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation
- Add more lesson content

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Inspired by Duolingo's gamification approach
- JLPT grammar patterns from official N4 curriculum
- Cherry blossom imagery from Japanese culture
- Community feedback and suggestions

## 💖 Made with Love

Built with ❤️ for Japanese language learners worldwide. がんばってください! (Ganbatte kudasai!)

---

**Happy Learning! 🌸✨**
#   S a k u r a  
 