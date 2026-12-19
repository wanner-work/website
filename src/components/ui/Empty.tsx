import type { ReactNode } from 'react'

interface Props {
  title: string
  children?: ReactNode
}

export default function Empty({ title, children }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-line px-6 py-12 text-center">
      <p className="text-sm text-muted">{title}</p>
      {children}
    </div>
  )
}
