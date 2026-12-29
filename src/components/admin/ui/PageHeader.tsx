import type { ReactNode } from 'react'

interface Props {
  title: string
  // Optional InfoTip beside the title; secondary explanations belong in a
  // tooltip, never in a sublabel on the page.
  info?: ReactNode
  children?: ReactNode
}

// The header of a page: title left, actions right. No description text.
export default function PageHeader({ title, info, children }: Props) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-2">
        <h1 className="text-3xl font-medium tracking-tight md:text-4xl">
          {title}
        </h1>
        {info}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      )}
    </header>
  )
}
