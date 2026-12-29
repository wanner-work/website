import type { HTMLAttributes } from 'react'
import LIST from '@/constants/admin/LIST'
import cn from '@/methods/ui/cn'

interface Props extends HTMLAttributes<HTMLUListElement> {
  // Without its own frame, for rows inside the frame of a larger block:
  // only the hairlines between rows.
  flush?: boolean
}

// The frame around a list of rows: one hairline border, hairlines between
// rows from edge to edge. Rows carry their own inset and hover surface.
export default function List({ flush, className, ...props }: Props) {
  return (
    <ul className={cn(flush ? LIST.flush : LIST.frame, className)} {...props} />
  )
}
