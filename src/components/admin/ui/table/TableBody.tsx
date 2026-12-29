import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  children: ReactNode
  className?: string
}

// The body of a table: the hairline of the last row belongs to the frame, so
// it is removed here (an optional TableFooter draws its own top hairline).
export default function TableBody({ children, className }: Props) {
  return (
    <tbody className={cn('[&>tr:last-child>td]:border-b-0', className)}>
      {children}
    </tbody>
  )
}
