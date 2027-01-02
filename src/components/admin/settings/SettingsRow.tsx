import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  label: string
  info?: ReactNode
  children: ReactNode
  stacked?: boolean
}

// One setting: label and optional InfoTip on the left, the control on the
// right. Stacked rows put a wide control (a code block, a text area) below.
// A list immediately below the row supplies its own top border.
export default function SettingsRow({ label, info, children, stacked }: Props) {
  return (
    <div
      className={cn(
        'flex gap-x-8 gap-y-3 border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0 has-[+ul]:border-b-0',
        stacked
          ? 'flex-col'
          : 'flex-col sm:flex-row sm:items-center sm:justify-between'
      )}
    >
      <div className="flex min-w-0 items-center gap-1 self-start sm:self-auto">
        <p className="text-sm">{label}</p>
        {info}
      </div>
      <div className={cn('min-w-0', !stacked && 'shrink-0')}>{children}</div>
    </div>
  )
}
