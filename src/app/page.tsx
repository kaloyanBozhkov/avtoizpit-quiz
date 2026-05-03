'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useQuizStore } from '@/app/_stores/quiz.store'
import { getCompletedSessions, clearSessions } from '@/utils/localStorage'
import type { CompletedSession, QuestionsData } from '@/utils/types/quiz.types'

export default function HomePage() {
  const router = useRouter()
  const { setQuestions, resetQuiz } = useQuizStore()
  const [sessions, setSessions] = useState<CompletedSession[]>([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    setSessions(getCompletedSessions())
    fetch('/data/questions.json')
      .then((r) => r.json())
      .then((d: QuestionsData) => {
        setTotal(d.total)
        setQuestions(d.questions)
      })
  }, [setQuestions])

  const best = sessions.length
    ? Math.max(...sessions.map((s) => Math.round((s.score / s.maxScore) * 100)))
    : null

  const handleStart = () => {
    resetQuiz()
    router.push('/quiz/1')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-bg px-6 py-12">
      {/* Logo / title */}
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-3xl">
          🚗
        </div>
        <h1 className="text-2xl font-black text-text-primary">Автоизпит</h1>
        <p className="text-sm text-muted">Практически тест — {total} въпроса</p>
      </div>

      {/* Best score */}
      {best !== null && (
        <div className="w-full max-w-xs rounded-2xl border border-border bg-card p-4 text-center">
          <p className="text-xs text-muted">Най-добър резултат</p>
          <p className="text-3xl font-black text-accent">{best}%</p>
          <p className="text-xs text-muted">{sessions.length} опита</p>
        </div>
      )}

      {/* CTA */}
      <div className="flex w-full max-w-xs flex-col gap-3">
        <button
          onClick={handleStart}
          className="flex h-14 w-full items-center justify-center rounded-xl bg-accent text-base font-bold uppercase tracking-wide text-bg transition hover:bg-accent-dim active:scale-95"
        >
          {sessions.length > 0 ? 'Нов тест →' : 'Започни →'}
        </button>
        {sessions.length > 0 && (
          <button
            onClick={() => { clearSessions(); setSessions([]) }}
            className="text-xs text-muted underline underline-offset-2 hover:text-text-secondary"
          >
            Изчисти историята
          </button>
        )}
      </div>
    </div>
  )
}
