import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  label: string
  info?: ReactNode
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
  htmlFor,
  hint,
  children,
  className
}: Props) {
  if (info || htmlFor) {
    return (
      <div className={cn('flex flex-col gap-1.5', className)}>
        <div className="flex items-center gap-1">
          <label htmlFor={htmlFor} className="text-xs text-muted">
            {label}
          </label>
          {info}
        </div>
        {children}
        {hint && <span className="text-note text-faint">{hint}</span>}
      </div>
    )
  }

  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="text-xs text-muted">{label}</span>
      {children}
      {hint && <span className="text-note text-faint">{hint}</span>}
    </label>
  )
}
