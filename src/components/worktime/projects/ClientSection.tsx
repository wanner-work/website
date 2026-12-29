import { Plus } from 'lucide-react'
import DurationFigure from '@/components/admin/figure/DurationFigure'
import Button from '@/components/admin/ui/Button'
import List from '@/components/admin/ui/list/List'
import ListRow from '@/components/admin/ui/list/ListRow'
import cn from '@/methods/ui/cn'
import type ClientItem from '@/types/worktime/ClientItem'
import type ProjectItem from '@/types/worktime/ProjectItem'
import ArchivedBadge from './ArchivedBadge'
import ProjectRow from './ProjectRow'

interface Props {
  client: ClientItem
  projects: ProjectItem[]
  totals?: Map<string, number>
  showArchived: boolean
  onEditClient: () => void
  onEditProject: (project: ProjectItem) => void
  onCreateProject: () => void
}

// A client as a heading row with its total hours and edit action, followed
// by its framed project list. Archived clients and projects are muted and
// badged in the «Alle» view; archived clients take no new projects.
export default function ClientSection({
  client,
  projects,
  totals,
  showArchived,
  onEditClient,
  onEditProject,
  onCreateProject
}: Props) {
  const total = projects.reduce(
    (sum, project) => sum + (totals?.get(project.id) ?? 0),
    0
  )
  const archived = showArchived && Boolean(client.archivedAt)

  return (
    <section className="animate-enter">
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <div className="flex min-w-0 items-center gap-2">
          <h2
            className={cn(
              'truncate text-body font-medium',
              archived && 'text-muted'
            )}
          >
            {client.name}
          </h2>
          {archived && <ArchivedBadge />}
        </div>
        <span className="text-sm text-muted">
          <DurationFigure seconds={total} />
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto"
          onClick={onEditClient}
        >
          Kunde bearbeiten
        </Button>
      </div>
      <List>
        {projects.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            seconds={totals?.get(project.id) ?? 0}
            showArchived={showArchived}
            clientArchived={Boolean(client.archivedAt)}
            onEdit={() => onEditProject(project)}
          />
        ))}
        {!client.archivedAt && (
          <ListRow
            leading={<Plus aria-hidden="true" className="size-4 text-muted" />}
            title={
              <span className="text-muted transition-colors duration-200 group-hover:text-foreground">
                Projekt hinzufügen
              </span>
            }
            cue="none"
            onClick={onCreateProject}
          />
        )}
      </List>
    </section>
  )
}
