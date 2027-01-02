import type { ReactNode } from 'react'

interface Props {
  label: string
  children: ReactNode
}

export default function BillFact({ label, children }: Props) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1.5 text-sm tabular-nums">{children}</dd>
    </div>
  )
}
