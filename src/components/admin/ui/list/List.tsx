import type { HTMLAttributes } from 'react'
import LIST from '@/constants/admin/LIST'
import cn from '@/methods/ui/cn'

interface Props extends HTMLAttributes<HTMLUListElement> {
  // Without its own frame, for rows inside the frame of a larger block:
  // only the hairlines between rows.
  flush?: boolean
  // Space between rows, without a frame or dividers.
  plain?: boolean
}

// The frame around a list of rows: one hairline border, hairlines between
// rows from edge to edge. Rows carry their own inset and hover surface.
export default function List({ flush, plain, className, ...props }: Props) {
  const frame = flush ? LIST.flush : LIST.frame

  return (
    <ul className={cn(plain ? 'grid gap-1' : frame, className)} {...props} />
  )
}
