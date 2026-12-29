import cn from '@/methods/ui/cn'
import Skeleton from './Skeleton'

interface Props {
  width?: 'full' | '3/4' | '1/2' | '1/3' | '1/4'
  className?: string
}

const WIDTHS = {
  full: 'w-full',
  '3/4': 'w-3/4',
  '1/2': 'w-1/2',
  '1/3': 'w-1/3',
  '1/4': 'w-1/4'
}

// A line of skeleton text: text-sm height (1.25rem), default two thirds
// wide. Same height as one line of body text, so swapping does not shift.
export default function SkeletonText({ width = '3/4', className }: Props) {
  return <Skeleton className={cn('h-5', WIDTHS[width], className)} />
}
