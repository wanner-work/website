import type { ReactNode } from 'react'
import TableHead from './TableHead'

interface Props {
  children: ReactNode
  // Reserve the trailing chevron column for clickable rows.
  cue?: boolean
}

// The quiet header row: body font, muted, h-11, one hairline below. The
// labels of the matching TableCell columns go in as TableHead children.
export default function TableHeader({ children, cue }: Props) {
  return (
    <thead className="text-left text-sm text-muted">
      <tr>
        {children}
        {cue && <TableHead aria-hidden="true" className="w-12 md:w-14" />}
      </tr>
    </thead>
  )
}
