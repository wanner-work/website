import { Archive, ArchiveRestore, Pencil, Plus, Trash2 } from 'lucide-react'
import Button from '@/components/worktime/ui/Button'
import Card from '@/components/worktime/ui/Card'
import useCatalogMutations from '@/hooks/worktime/useCatalogMutations'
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

export default function ClientCard({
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
    <Card className="flex flex-col" muted={Boolean(client.archivedAt)}>
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-xl tracking-tight">
            {client.name}
            {client.archivedAt && (
              <span className="ml-2 bg-surface px-2 py-0.5 align-middle text-xs text-muted">
                archiviert
              </span>
            )}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {formatDuration(total)} h total · {client.projectCount}{' '}
            {client.projectCount === 1 ? 'Projekt' : 'Projekte'}
          </p>
        </div>
        <div className="flex shrink-0 gap-1">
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
      </header>
      {client.address && (
        <p className="mb-4 text-xs whitespace-pre-line text-faint">
          {client.address}
        </p>
      )}
      <ul className="flex flex-1 flex-col gap-1">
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
        className="mt-3 self-start"
        onClick={onCreateProject}
      >
        <Plus /> Projekt hinzufügen
      </Button>
    </Card>
  )
}
