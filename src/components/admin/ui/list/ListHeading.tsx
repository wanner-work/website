import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  title: ReactNode
  aside?: ReactNode
  className?: string
}

// A heading above a framed list, e.g. a day with its total on the right.
export default function ListHeading({ title, aside, className }: Props) {
  return (
    <div
      className={cn(
        'mb-3 flex items-baseline justify-between gap-3',
        className
      )}
    >
      <h2 className="text-body font-medium">{title}</h2>
      {aside && (
        <span className="shrink-0 text-sm text-muted tabular-nums">
          {aside}
        </span>
      )}
    </div>
  )
}
