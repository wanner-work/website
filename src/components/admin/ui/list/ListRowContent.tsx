import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import LIST from '@/constants/admin/LIST'
import cn from '@/methods/ui/cn'

interface Props {
  leading?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  aside?: ReactNode
  cue?: string
  children?: ReactNode
}

// The inside of a row: leading slot, title with an optional muted second
// line, muted aside, trailing children and the cue ("chevron", "none" or a
// label such as "Bearbeiten").
export default function ListRowContent({
  leading,
  title,
  subtitle,
  aside,
  cue,
  children
}: Props) {
  return (
    <>
      {leading && (
        <span className="inline-flex shrink-0 items-center">{leading}</span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate">{title}</span>
        {subtitle && (
          <span className="mt-0.5 block truncate text-meta text-muted">
            {subtitle}
          </span>
        )}
      </span>
      {aside && (
        <span className="shrink-0 text-muted tabular-nums">{aside}</span>
      )}
      {children && (
        <span className="inline-flex shrink-0 items-center gap-2">
          {children}
        </span>
      )}
      {cue && cue !== 'none' && (
        <span
          className={cn(
            LIST.cue,
            cue === 'chevron' ? 'text-muted' : 'text-foreground'
          )}
        >
          {cue !== 'chevron' && cue}
          <ChevronRight aria-hidden="true" className={LIST.chevron} />
        </span>
      )}
    </>
  )
}
