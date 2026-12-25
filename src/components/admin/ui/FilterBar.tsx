import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  // The main controls as bare cells (Segmented and PeriodNav with `bare`),
  // top left.
  children: ReactNode
  // State and actions (counts, reset), in a cell top right.
  aside?: ReactNode
  // Bare fields (FilterSearch, Select with `bare`) joined in a row below.
  fields?: ReactNode
  className?: string
}

// One framed bar for the filters of a page: two rows of joined cells, split
// by hairlines. The controls on top, the fields below.
export default function FilterBar({
  children,
  aside,
  fields,
  className
}: Props) {
  return (
    <div
      className={cn(
        'flex flex-col gap-px border border-line bg-line',
        className
      )}
    >
      <div className="flex flex-wrap gap-px">
        {children}
        <div className="flex min-h-11 flex-1 items-center justify-end gap-3 bg-background px-4">
          {aside}
        </div>
      </div>
      {fields && (
        <div className="flex flex-col gap-px md:flex-row md:*:flex-1">
          {fields}
        </div>
      )}
    </div>
  )
}
