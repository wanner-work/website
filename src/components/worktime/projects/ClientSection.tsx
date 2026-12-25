import { Archive, ArchiveRestore, Pencil, Plus, Trash2 } from 'lucide-react'
import Button from '@/components/admin/ui/Button'
import useCatalogMutations from '@/hooks/worktime/useCatalogMutations'
import cn from '@/methods/ui/cn'
import formatDuration from '@/methods/worktime/format/formatDuration'
import type ClientItem from '@/types/worktime/ClientItem'
import type ProjectItem from '@/types/worktime/ProjectItem'
import ProjectRow from './ProjectRow'

interface Props {
  client: ClientItem
  projects: ProjectItem[]
  totals?: Map<string, number>
  onEditClient: () => void
  onEditProject: (project: ProjectItem) => void
  onCreateProject: () => void
}

// A client as a list: its name and total as the heading, its projects as
// rows between hairlines.
export default function ClientSection({
  client,
  projects,
  totals,
  onEditClient,
  onEditProject,
  onCreateProject
}: Props) {
  const { updateClient, removeClient } = useCatalogMutations()
  const total = projects.reduce(
    (sum, project) => sum + (totals?.get(project.id) ?? 0),
    0
  )

  return (
    <section className={cn('animate-enter', client.archivedAt && 'opacity-60')}>
      <header className="group flex items-start gap-3 border-b border-line pb-3 pl-2">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-body font-medium">
            {client.name}
            {client.archivedAt && (
              <span className="ml-2 font-mono text-meta font-normal text-faint">
                archiviert
              </span>
            )}
          </h2>
          {client.address && (
            <p className="mt-0.5 truncate text-xs text-faint">
              {client.address.split('\n').join(', ')}
            </p>
          )}
        </div>
        <div className="flex shrink-0 gap-0.5 opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100">
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Kunde bearbeiten"
            title="Bearbeiten"
            onClick={onEditClient}
          >
            <Pencil />
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label={client.archivedAt ? 'Wiederherstellen' : 'Archivieren'}
            title={client.archivedAt ? 'Wiederherstellen' : 'Archivieren'}
            onClick={() =>
              updateClient.mutate({
                id: client.id,
                archived: !client.archivedAt
              })
            }
          >
            {client.archivedAt ? <ArchiveRestore /> : <Archive />}
          </Button>
          {client.projectCount === 0 && (
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label="Kunde löschen"
              title="Löschen"
              onClick={() => {
                if (window.confirm(`«${client.name}» endgültig löschen?`)) {
                  removeClient.mutate({ id: client.id })
                }
              }}
            >
              <Trash2 />
            </Button>
          )}
        </div>
        <p className="w-20 shrink-0 pt-0.5 pr-2 text-right text-sm text-muted tabular-nums">
          {formatDuration(total)} h
        </p>
      </header>
      <ul>
        {projects.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            seconds={totals?.get(project.id) ?? 0}
            onEdit={() => onEditProject(project)}
          />
        ))}
      </ul>
      <Button
        size="sm"
        variant="ghost"
        className="mt-2"
        onClick={onCreateProject}
      >
        <Plus /> Projekt hinzufügen
      </Button>
    </section>
  )
}
