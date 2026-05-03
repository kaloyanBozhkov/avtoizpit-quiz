'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useQuizStore } from '@/app/_stores/quiz.store'
import { saveCompletedSession, getAnonId } from '@/utils/localStorage'
import { cn } from '@/utils/cn'

export default function ResultsPage() {
  const router = useRouter()
  const { questions, selectedAnswers, xp, submitted, resetQuiz } = useQuizStore()

  const maxScore = questions.reduce((sum, q) => sum + q.points * 10, 0)
  const pct = maxScore > 0 ? Math.round((xp / maxScore) * 100) : 0
  const passed = pct >= 65

  useEffect(() => {
    if (!submitted || questions.length === 0) {
      router.push('/')
      return
    }
    saveCompletedSession({
      sessionId: getAnonId(),
      completedAt: new Date().toISOString(),
      score: xp,
      maxScore,
      totalQuestions: questions.length,
    })
  }, [submitted, questions, xp, maxScore, router])

  const handleRetry = () => {
    resetQuiz()
    router.push('/quiz/1')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-bg px-6 py-12">
      {/* Score ring */}
      <div className="flex flex-col items-center gap-2">
        <div
          className={cn(
            'flex h-36 w-36 flex-col items-center justify-center rounded-full border-4',
            passed ? 'border-accent' : 'border-red-500',
          )}
        >
          <span className={cn('text-4xl font-black', passed ? 'text-accent' : 'text-red-400')}>
            {pct}%
          </span>
          <span className="text-xs text-muted">резултат</span>
        </div>
        <span className={cn('text-lg font-bold', passed ? 'text-accent' : 'text-red-400')}>
          {passed ? '✓ Успех!' : '✗ Неуспешно'}
        </span>
      </div>

      {/* Stats */}
      <div className="w-full max-w-xs rounded-2xl border border-border bg-card p-5 space-y-3">
        <StatRow label="XP спечелени" value={`${xp} / ${maxScore}`} accent />
        <StatRow label="Въпроси" value={`${questions.length}`} />
        <StatRow label="Правилни" value={`${Math.round(questions.length * pct / 100)}`} />
      </div>

      {/* Actions */}
      <div className="flex w-full max-w-xs flex-col gap-3">
        <button
          onClick={handleRetry}
          className="flex h-13 w-full items-center justify-center rounded-xl bg-accent text-sm font-bold uppercase tracking-wide text-bg transition hover:bg-accent-dim active:scale-95"
        >
          Опитай отново
        </button>
        <button
          onClick={() => { resetQuiz(); router.push('/') }}
          className="flex h-12 w-full items-center justify-center rounded-xl border border-border bg-surface text-sm font-semibold text-muted transition hover:border-accent/40 hover:text-text-primary"
        >
          Начало
        </button>
      </div>
    </div>
  )
}

function StatRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted">{label}</span>
      <span className={cn('text-sm font-bold', accent ? 'text-accent' : 'text-text-primary')}>
        {value}
      </span>
    </div>
  )
}
