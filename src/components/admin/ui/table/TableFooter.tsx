import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  children: ReactNode
  className?: string
}

// The totals row at the bottom of a table: one hairline on top, medium text,
// cells as TableCell children.
export default function TableFooter({ children, className }: Props) {
  return (
    <tfoot
      className={cn(
        'border-t border-line font-medium [&>tr>td]:border-b-0',
        className
      )}
    >
      <tr>{children}</tr>
    </tfoot>
  )
}
