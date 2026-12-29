import DurationFigure from '@/components/admin/figure/DurationFigure'
import ListRow from '@/components/admin/ui/list/ListRow'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import cn from '@/methods/ui/cn'
import type ProjectItem from '@/types/worktime/ProjectItem'
import ArchivedBadge from './ArchivedBadge'

interface Props {
  project: ProjectItem
  seconds: number
  showArchived: boolean
  clientArchived: boolean
  onEdit: () => void
}

// One project as a row of its client's framed list: colour dot, name,
// tracked time and the always-visible «Bearbeiten» cue.
export default function ProjectRow({
  project,
  seconds,
  showArchived,
  clientArchived,
  onEdit
}: Props) {
  const archived = showArchived && Boolean(project.archivedAt)
  const muted = showArchived && (Boolean(project.archivedAt) || clientArchived)

  return (
    <ListRow
      leading={<ProjectDot color={project.color} size="md" />}
      title={
        <span className="flex min-w-0 items-center gap-2">
          <span className={cn('truncate', muted && 'text-muted')}>
            {project.name}
          </span>
          {archived && <ArchivedBadge />}
        </span>
      }
      aside={<DurationFigure seconds={seconds} />}
      cue="Bearbeiten"
      onClick={onEdit}
    />
  )
}
