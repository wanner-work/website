import LIST from '@/constants/admin/LIST'
import cn from '@/methods/ui/cn'
import Skeleton from './Skeleton'

interface Props {
  rows?: number
  // Two lines (title and a muted subtitle) for lists whose rows carry a
  // subtitle; same height as the real two-line row.
  lines?: 1 | 2
  // Without its own frame, for rows inside the frame of a larger block.
  flush?: boolean
  className?: string
}

// A framed list of skeleton rows with the exact height and inset of ListRow
// / ListItem, so swapping to the real list does not move anything.
export default function ListSkeleton({
  rows = 5,
  lines = 1,
  flush,
  className
}: Props) {
  return (
    <div
      aria-hidden="true"
      className={cn(flush ? LIST.flush : LIST.frame, className)}
    >
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className={LIST.row}>
          <Skeleton className="size-2 shrink-0" />
          {lines === 2 ? (
            <span className="min-w-0 flex-1">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="mt-0.5 h-4.5 w-1/2" />
            </span>
          ) : (
            <Skeleton className="h-4 w-1/3" />
          )}
          <Skeleton className="ml-auto h-4 w-12 shrink-0" />
        </div>
      ))}
    </div>
  )
}
