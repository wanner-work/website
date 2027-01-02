import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  label: string
  info?: ReactNode
  // At the right end of the label row, e.g. a link to manage the options.
  action?: ReactNode
  // Associates the label with a field outside the label element (needed
  // when an InfoTip sits beside the label so it does not become part of the
  // field's accessible name).
  htmlFor?: string
  hint?: ReactNode
  children: ReactNode
  className?: string
}

export default function Field({
  label,
  info,
  action,
  htmlFor,
  hint,
  children,
  className
}: Props) {
  if (info || action || htmlFor) {
    return (
      <div className={cn('flex flex-col gap-1.5', className)}>
        <div className="flex min-h-6 items-center gap-1 pointer-coarse:min-h-11">
          <label htmlFor={htmlFor} className="text-xs text-muted">
            {label}
          </label>
          {info}
          {action && <div className="ml-auto flex">{action}</div>}
        </div>
        {children}
        {hint && <span className="text-note text-faint">{hint}</span>}
      </div>
    )
  }

  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="flex min-h-6 items-center text-xs text-muted pointer-coarse:min-h-11">
        {label}
      </span>
      {children}
      {hint && <span className="text-note text-faint">{hint}</span>}
    </label>
  )
}
