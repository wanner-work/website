import type ProjectColor from '@/types/ProjectColor'
import ProjectDot from './ProjectDot'

interface Props {
  name: string
  color: ProjectColor
  client?: string
}

export default function ProjectPill({ name, color, client }: Props) {
  return (
    <span className="inline-flex max-w-full min-w-0 items-center gap-2 rounded-full bg-raised px-3 py-1.5 text-sm">
      <ProjectDot color={color} />
      <span className="truncate">{name}</span>
      {client && <span className="truncate text-xs text-muted">{client}</span>}
    </span>
  )
}
