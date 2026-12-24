import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  label: string
  hint?: ReactNode
  children: ReactNode
  className?: string
}

export default function Field({ label, hint, children, className }: Props) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="text-xs text-muted">{label}</span>
      {children}
      {hint && <span className="text-note text-faint">{hint}</span>}
    </label>
  )
}
