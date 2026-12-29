import type { ReactNode } from 'react'

interface Props {
  title: ReactNode
  // Optional InfoTip beside the title.
  info?: ReactNode
  children?: ReactNode
}

// The header of a section within a page: title and InfoTip left, actions
// right. No description text.
export default function SectionHeader({ title, info, children }: Props) {
  return (
    <header className="mb-5 flex min-h-8 flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-1.5">
        <h2 className="text-body font-medium">{title}</h2>
        {info}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      )}
    </header>
  )
}
