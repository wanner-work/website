import type { ThHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> {
  align?: 'left' | 'right' | 'center'
  numeric?: boolean
  className?: string
}

const ALIGN = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center'
}

// A quiet column heading in the body font (never mono, never uppercase).
export default function TableHead({
  align,
  numeric,
  className,
  scope = 'col',
  ...props
}: Props) {
  const side = align ?? (numeric ? 'right' : 'left')

  return (
    <th
      scope={scope}
      className={cn(
        'h-11 border-b border-line px-4 text-sm font-normal text-muted md:px-5',
        ALIGN[side],
        numeric && 'tabular-nums',
        className
      )}
      {...props}
    />
  )
}
