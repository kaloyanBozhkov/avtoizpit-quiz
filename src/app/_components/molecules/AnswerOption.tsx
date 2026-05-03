'use client'

import { cn } from '@/utils/cn'

type AnswerOptionProps = {
  label: string
  text: string
  selected: boolean
  correct?: boolean | null
  onClick: () => void
  disabled?: boolean
  className?: string
}

const LABELS = ['A', 'B', 'C', 'D']

export function AnswerOption({
  label,
  text,
  selected,
  correct = null,
  onClick,
  disabled,
  className,
}: AnswerOptionProps) {
  const isRevealed = correct !== null

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200',
        // base
        'border-border bg-card text-text-primary',
        // selected (not yet revealed)
        selected && !isRevealed && 'border-accent bg-accent/10',
        // revealed correct
        isRevealed && correct && 'border-accent bg-accent/15 text-accent',
        // revealed incorrect + was selected
        isRevealed && !correct && selected && 'border-red-500 bg-red-500/10 text-red-400',
        // hover
        !disabled && !selected && !isRevealed && 'hover:border-accent/50 hover:bg-card/80',
        disabled && 'cursor-default',
        className,
      )}
    >
      <span
        className={cn(
          'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold',
          'border-border bg-surface text-muted',
          selected && !isRevealed && 'border-accent bg-accent text-bg',
          isRevealed && correct && 'border-accent bg-accent text-bg',
          isRevealed && !correct && selected && 'border-red-500 bg-red-500 text-white',
        )}
      >
        {label}
      </span>
      <span className="text-sm font-medium leading-snug">{text}</span>
    </button>
  )
}
