import cn from '@/methods/ui/cn'
import Skeleton from './Skeleton'

interface Props {
  rows?: number
  columns?: number
  // Two lines in the first column (e.g. project with its client below).
  lines?: 1 | 2
  cue?: boolean
  className?: string
}

// A framed table skeleton: a quiet header line and n rows with the same cell
// padding (py-4) and hairline frame as Table / TableHeader / TableRow, so
// swapping to the real table does not shift. Pass the page's column count and
// whether its rows are clickable (chevron column).
export default function TableSkeleton({
  rows = 6,
  columns = 4,
  lines = 1,
  cue,
  className
}: Props) {
  return (
    <div aria-hidden="true" className={cn('border border-line', className)}>
      <div className="flex h-11 items-center gap-4 border-b border-line px-4 md:px-5">
        {Array.from({ length: columns }, (_, index) => (
          <Skeleton key={index} className="h-3.5 flex-1" />
        ))}
        {cue && <Skeleton className="h-3.5 w-4 shrink-0" />}
      </div>
      {Array.from({ length: rows }, (_, row) => (
        <div
          key={row}
          className="flex items-center gap-4 border-b border-line px-4 py-4 last:border-b-0 md:px-5"
        >
          {Array.from({ length: columns }, (_, column) =>
            column === 0 && lines === 2 ? (
              <span key={column} className="min-w-0 flex-1">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="mt-0.5 h-4 w-1/2" />
              </span>
            ) : (
              <Skeleton key={column} className="h-5 flex-1" />
            )
          )}
          {cue && <Skeleton className="h-5 w-4 shrink-0" />}
        </div>
      ))}
    </div>
  )
}
