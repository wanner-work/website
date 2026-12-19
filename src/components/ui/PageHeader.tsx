import type { ReactNode } from 'react'

interface Props {
  title: string
  description?: ReactNode
  children?: ReactNode
}

export default function PageHeader({ title, description, children }: Props) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 md:pl-2">
      <div>
        <h1 className="text-figure font-light">{title}</h1>
        {description && (
          <p className="mt-2 text-sm text-muted">{description}</p>
        )}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      )}
    </header>
  )
}
