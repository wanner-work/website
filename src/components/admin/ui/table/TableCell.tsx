import type { TdHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> {
  align?: 'left' | 'right' | 'center'
  muted?: boolean
  numeric?: boolean
  className?: string
}

const ALIGN = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center'
}

// A cell of a framed table: inset like a list row, hairline below (the last
// row's hairline is removed by TableBody). `numeric` right-aligns and sets
// tabular-nums; `muted` sets muted text.
export default function TableCell({
  align,
  muted,
  numeric,
  className,
  ...props
}: Props) {
  const side = align ?? (numeric ? 'right' : 'left')

  return (
    <td
      className={cn(
        'border-b border-line px-4 py-4 align-middle text-sm md:px-5',
        ALIGN[side],
        muted && 'text-muted',
        numeric && 'whitespace-nowrap tabular-nums',
        className
      )}
      {...props}
    />
  )
}
