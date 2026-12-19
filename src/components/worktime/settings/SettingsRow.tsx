import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  label: string
  description?: ReactNode
  children: ReactNode
  stacked?: boolean
}

// One setting: label and description on the left, the control on the right.
// Stacked rows put a wide control (a code block, a text area) below.
export default function SettingsRow({
  label,
  description,
  children,
  stacked
}: Props) {
  return (
    <div
      className={cn(
        'flex gap-x-8 gap-y-3 border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0',
        stacked
          ? 'flex-col'
          : 'flex-col sm:flex-row sm:items-center sm:justify-between'
      )}
    >
      <div className="min-w-0">
        <p className="text-sm">{label}</p>
        {description && (
          <p className="mt-1 text-sm text-pretty text-muted">{description}</p>
        )}
      </div>
      <div className={cn('min-w-0', !stacked && 'shrink-0')}>{children}</div>
    </div>
  )
}
