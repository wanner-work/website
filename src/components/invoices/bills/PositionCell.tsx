import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  label: string
  // From md up only the first line shows its labels.
  first: boolean
  children: ReactNode
  className?: string
}

export default function PositionCell({
  label,
  first,
  children,
  className
}: Props) {
  return (
    <label className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <span className={cn('text-xs text-muted', !first && 'md:sr-only')}>
        {label}
      </span>
      {children}
    </label>
  )
}
