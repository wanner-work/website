import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  // The main controls (period, view), top left.
  children: ReactNode
  // State and actions (counts, reset), top right.
  aside?: ReactNode
  // Bare fields (FilterSearch, Select with `bare`) joined in a row below.
  fields?: ReactNode
  className?: string
}

// One framed bar for the filters of a page: the controls on top, the fields
// as joined cells below, split by hairlines.
export default function FilterBar({
  children,
  aside,
  fields,
  className
}: Props) {
  return (
    <div className={cn('border border-line', className)}>
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-6 gap-y-1 px-3 py-1">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {children}
        </div>
        {aside && <div className="flex items-center gap-3">{aside}</div>}
      </div>
      {fields && (
        <div className="flex flex-col gap-px border-t border-line bg-line md:flex-row md:*:flex-1">
          {fields}
        </div>
      )}
    </div>
  )
}
