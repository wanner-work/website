import { ChevronRight } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<HTMLAttributes<HTMLTableRowElement>, 'onClick'> {
  // Makes the whole row a target: a real button overlays the row (via
  // `absolute inset-0` against the relative row) and the row ends in a
  // chevron cell. Pass `label` as the accessible name of that button.
  onActivate?: () => void
  label?: string
  selected?: boolean
  disabled?: boolean
  children: ReactNode
  className?: string
}

// A row of a framed table. Static by default; with `onActivate` the whole
// row is clickable and keyboard accessible through an overlaid button while
// the table semantics stay intact. Cells of a clickable row should not
// contain their own controls.
export default function TableRow({
  onActivate,
  label,
  selected,
  disabled,
  children,
  className,
  ...props
}: Props) {
  if (!onActivate) {
    return (
      <tr {...props} className={cn(selected && 'bg-surface', className)}>
        {children}
      </tr>
    )
  }

  return (
    <tr
      {...props}
      aria-current={selected ? 'true' : undefined}
      className={cn(
        'group relative',
        !disabled && 'cursor-pointer hover:bg-surface',
        selected && 'bg-surface',
        disabled && 'opacity-50',
        className
      )}
    >
      {children}
      <td className="w-12 border-b border-line px-4 text-right align-middle md:w-14 md:px-5">
        <ChevronRight
          aria-hidden="true"
          className={cn(
            'ml-auto size-4 text-muted',
            !disabled &&
              'transition-transform duration-200 ease-glide group-hover:translate-x-0.5 motion-reduce:transition-none'
          )}
        />
        <button
          type="button"
          data-ruido="tap"
          aria-label={label}
          disabled={disabled}
          onClick={onActivate}
          className="absolute inset-0 cursor-pointer focus-visible:-outline-offset-2 disabled:cursor-default"
        />
      </td>
    </tr>
  )
}
