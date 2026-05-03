import { cn } from '@/utils/cn'

type XPBadgeProps = {
  xp: number
  className?: string
}

export function XPBadge({ xp, className }: XPBadgeProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-1 rounded-full border border-xp/30 bg-xp/10 px-3 py-1',
        className,
      )}
    >
      <span className="text-xs font-bold text-xp">⚡ {xp} XP</span>
    </div>
  )
}
