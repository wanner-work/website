import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'
import Button from './Button'

interface Props {
  // The cells: FilterSearch and quiet Selects.
  children: ReactNode
  // Shows the reset button on the right while filters are active.
  onReset?: () => void
  resetLabel?: string
  // The action whose outcome the filters shape (the PDF report), at the
  // end of the row: right on wide screens, full width below on phones.
  action?: ReactNode
  className?: string
}

// The filter row of a page: the controls as joined cells in one hairline
// frame, like the timer row (stacked on phones), with a «Filter
// zurücksetzen» ghost button on the right when filters are active and an
// optional action after it.
export default function FilterRow({
  children,
  onReset,
  resetLabel = 'Filter zurücksetzen',
  action,
  className
}: Props) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <div className="flex w-full min-w-0 flex-col gap-px border border-line bg-line sm:w-auto sm:flex-row sm:flex-wrap">
        {children}
      </div>
      {(onReset || action) && (
        <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:ml-auto sm:w-auto sm:self-stretch">
          {onReset && (
            <Button variant="ghost" size="sm" onClick={onReset}>
              {resetLabel}
            </Button>
          )}
          {action && (
            <div className="flex w-full items-stretch gap-px self-stretch sm:w-auto [&>button:first-child]:flex-1">
              {action}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
