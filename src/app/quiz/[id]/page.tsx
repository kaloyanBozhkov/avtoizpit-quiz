'use client'

import { useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { useQuizStore } from '@/app/_stores/quiz.store'
import { QuestionCard } from '@/app/_components/organisms/QuestionCard'
import { ProgressBar } from '@/app/_components/atoms/ProgressBar'
import { XPBadge } from '@/app/_components/atoms/XPBadge'
import { cn } from '@/utils/cn'
import type { QuestionsData } from '@/utils/types/quiz.types'

type PageProps = { params: Promise<{ id: string }> }

export default function QuizPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const {
    questions,
    currentIndex,
    selectedAnswers,
    submitted,
    xp,
    setQuestions,
    nextQuestion,
    prevQuestion,
    submitQuiz,
    resetQuiz,
  } = useQuizStore()

  useEffect(() => {
    fetch('/data/questions.json')
      .then((r) => r.json())
      .then((data: QuestionsData) => setQuestions(data.questions))
  }, [setQuestions])

  const question = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1
  const hasAnswered = question ? (selectedAnswers[question.id] ?? []).length > 0 : false
  const answeredCount = Object.keys(selectedAnswers).length

  if (!question) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
      </div>
    )
  }

  const handleNext = () => {
    if (isLast) {
      submitQuiz()
      router.push('/results')
    } else {
      nextQuestion()
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <button
          onClick={() => { resetQuiz(); router.push('/') }}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted transition hover:border-accent/50 hover:text-text-primary"
        >
          ✕
        </button>
        <div className="flex flex-col items-center gap-1">
          <span className="text-xs font-semibold text-muted">
            {currentIndex + 1} / {questions.length}
          </span>
          <ProgressBar current={currentIndex + 1} total={questions.length} className="w-40" />
        </div>
        <XPBadge xp={xp} />
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <QuestionCard question={question} />
      </main>

      {/* Footer */}
      <footer className="flex items-center gap-3 border-t border-border px-4 py-4 pb-8">
        {currentIndex > 0 && (
          <button
            onClick={prevQuestion}
            className="flex h-12 items-center justify-center rounded-xl border border-border bg-surface px-5 text-sm font-semibold text-muted transition hover:border-accent/40 hover:text-text-primary"
          >
            ← Назад
          </button>
        )}
        <button
          onClick={handleNext}
          disabled={!hasAnswered}
          className={cn(
            'flex h-12 flex-1 items-center justify-center rounded-xl text-sm font-bold uppercase tracking-wide transition-all duration-200',
            hasAnswered
              ? 'bg-accent text-bg hover:bg-accent-dim active:scale-95'
              : 'cursor-not-allowed bg-surface text-muted',
          )}
        >
          {isLast ? 'Предай →' : 'Напред →'}
        </button>
      </footer>
    </div>
  )
}
