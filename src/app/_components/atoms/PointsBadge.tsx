import { cn } from '@/utils/cn'

type PointsBadgeProps = {
  points: number
  className?: string
}

export function PointsBadge({ points, className }: PointsBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 text-xs font-bold text-accent',
        className,
      )}
    >
      +{points} PTS
    </span>
  )
}
