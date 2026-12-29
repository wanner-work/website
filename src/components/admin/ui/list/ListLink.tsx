import { Link, type LinkProps } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import LIST from '@/constants/admin/LIST'
import cn from '@/methods/ui/cn'
import ListRowContent from './ListRowContent'

interface Props extends Omit<
  LinkProps,
  'children' | 'className' | 'title' | 'activeProps'
> {
  leading?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  aside?: ReactNode
  // "chevron" (default), "none" or an action label such as "Bearbeiten".
  cue?: string
  selected?: boolean
  className?: string
}

// A clickable row inside List that navigates with a TanStack Router Link.
// Same slots and cue as ListRow.
export default function ListLink({
  leading,
  title,
  subtitle,
  aside,
  cue = 'chevron',
  selected,
  className,
  ...link
}: Props) {
  return (
    <li>
      <Link
        data-ruido="tap"
        {...link}
        className={cn(
          LIST.row,
          LIST.interactive,
          selected && 'bg-surface',
          className
        )}
      >
        <ListRowContent
          leading={leading}
          title={title}
          subtitle={subtitle}
          aside={aside}
          cue={cue}
        />
      </Link>
    </li>
  )
}
