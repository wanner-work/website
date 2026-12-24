import type ProjectColor from '@/types/worktime/ProjectColor'
import ProjectDot from './ProjectDot'

interface Props {
  name: string
  color: ProjectColor
  client?: string
  stacked?: boolean
}

// A project with its colour and client. Inline, the client gives way first
// when space runs out; stacked, it sits on a second line under the name.
export default function ProjectPill({ name, color, client, stacked }: Props) {
  if (stacked) {
    return (
      <span className="flex min-w-0 items-baseline gap-2.5">
        <span className="translate-y-px">
          <ProjectDot color={color} />
        </span>
        <span className="min-w-0">
          <span className="block truncate">{name}</span>
          {client && (
            <span className="block truncate text-xs text-faint">{client}</span>
          )}
        </span>
      </span>
    )
  }

  return (
    <span className="inline-flex max-w-full min-w-0 items-center gap-2 px-3 py-1.5 text-sm">
      <ProjectDot color={color} />
      <span className="max-w-full shrink-0 truncate">{name}</span>
      {client && (
        <span className="min-w-0 truncate text-xs text-muted">{client}</span>
      )}
    </span>
  )
}
