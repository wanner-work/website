import type { ReactNode } from 'react'

interface Props {
  title: ReactNode
  children?: ReactNode
}

export default function CardHeader({ title, children }: Props) {
  return (
    <header className="mb-4 flex min-h-8 flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-normal tracking-tight">{title}</h2>
      {children && (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      )}
    </header>
  )
}
