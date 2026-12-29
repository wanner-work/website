import type { ButtonHTMLAttributes, ReactNode } from 'react'
import LIST from '@/constants/admin/LIST'
import cn from '@/methods/ui/cn'
import ListRowContent from './ListRowContent'

interface Props extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'title' | 'children'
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

// A clickable row inside List. The whole row is a button; the cue is always
// visible and the hover surface fills exactly this row.
export default function ListRow({
  leading,
  title,
  subtitle,
  aside,
  cue = 'chevron',
  selected,
  className,
  type = 'button',
  ...props
}: Props) {
  return (
    <li>
      <button
        data-ruido="tap"
        {...props}
        type={type}
        aria-current={props['aria-current'] ?? (selected ? 'true' : undefined)}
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
      </button>
    </li>
  )
}
