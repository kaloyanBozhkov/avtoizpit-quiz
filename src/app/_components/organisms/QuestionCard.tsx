'use client'

import Image from 'next/image'
import { useQuizStore } from '@/app/_stores/quiz.store'
import { AnswerOption } from '../molecules/AnswerOption'
import { PointsBadge } from '../atoms/PointsBadge'
import { cn } from '@/utils/cn'
import type { Question } from '@/utils/types/quiz.types'

type QuestionCardProps = {
  question: Question
  className?: string
}

export function QuestionCard({ question, className }: QuestionCardProps) {
  const { selectedAnswers, selectAnswer, submitted } = useQuizStore()
  const selected = selectedAnswers[question.id] ?? []
  const isMulti = question.correctAnswersCount > 1

  return (
    <div className={cn('flex flex-col gap-5', className)}>
      {/* Points + hint */}
      <div className="flex items-center gap-2">
        <PointsBadge points={question.points} />
        {isMulti && (
          <span className="text-xs text-muted">Изберете {question.correctAnswersCount} отговора</span>
        )}
      </div>

      {/* Question image */}
      {question.imageUrl && (
        <div className="relative h-44 w-full overflow-hidden rounded-xl border border-border bg-surface">
          <Image
            src={question.imageUrl}
            alt="Пътен знак"
            fill
            className="object-contain p-4"
            unoptimized
          />
        </div>
      )}

      {/* Question text */}
      <p className="text-lg font-bold leading-snug text-text-primary">{question.text}</p>

      {/* Answers */}
      <div className="flex flex-col gap-2.5">
        {question.answers.map((answer, i) => {
          const isSelected = selected.includes(answer.index)
          const revealed = submitted ? answer.isCorrect : null

          return (
            <AnswerOption
              key={answer.index}
              label={['A', 'B', 'C', 'D'][i]}
              text={answer.text}
              selected={isSelected}
              correct={revealed}
              onClick={() => selectAnswer(question.id, answer.index)}
              disabled={submitted}
            />
          )
        })}
      </div>
    </div>
  )
}
