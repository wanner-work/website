import type { LiHTMLAttributes, ReactNode } from 'react'
import LIST from '@/constants/admin/LIST'
import cn from '@/methods/ui/cn'
import ListRowContent from './ListRowContent'

interface Props extends Omit<
  LiHTMLAttributes<HTMLLIElement>,
  'title' | 'children'
> {
  leading?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  aside?: ReactNode
  children?: ReactNode
  className?: string
}

// A static row inside List: same inset and height as ListRow, no hover and
// no cue. Trailing children sit after the aside (e.g. a quiet action).
export default function ListItem({
  leading,
  title,
  subtitle,
  aside,
  children,
  className,
  ...props
}: Props) {
  return (
    <li {...props} className={cn(LIST.row, className)}>
      <ListRowContent
        leading={leading}
        title={title}
        subtitle={subtitle}
        aside={aside}
      >
        {children}
      </ListRowContent>
    </li>
  )
}
