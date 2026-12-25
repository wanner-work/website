import { Link } from '@tanstack/react-router'
import { Archive, ArchiveRestore, Pencil, Trash2 } from 'lucide-react'
import Button from '@/components/admin/ui/Button'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import useCatalogMutations from '@/hooks/worktime/useCatalogMutations'
import cn from '@/methods/ui/cn'
import formatDuration from '@/methods/worktime/format/formatDuration'
import type ProjectItem from '@/types/worktime/ProjectItem'

interface Props {
  project: ProjectItem
  seconds: number
  onEdit: () => void
}

export default function ProjectRow({ project, seconds, onEdit }: Props) {
  const { updateProject, removeProject } = useCatalogMutations()

  return (
    <li
      className={cn(
        'group flex h-12 items-center gap-3 border-b border-line pr-2 pl-2 transition-colors hover:bg-surface',
        project.archivedAt && 'opacity-50'
      )}
    >
      <ProjectDot color={project.color} size="md" />
      <Link
        to="/admin/worktime/entries"
        search={{ projectId: project.id, kind: 'month' }}
        className="min-w-0 flex-1 truncate text-sm hover:underline"
      >
        {project.name}
      </Link>
      <div className="flex gap-0.5 opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100">
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Projekt bearbeiten"
          title="Bearbeiten"
          onClick={onEdit}
        >
          <Pencil />
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label={project.archivedAt ? 'Wiederherstellen' : 'Archivieren'}
          title={project.archivedAt ? 'Wiederherstellen' : 'Archivieren'}
          onClick={() =>
            updateProject.mutate({
              id: project.id,
              archived: !project.archivedAt
            })
          }
        >
          {project.archivedAt ? <ArchiveRestore /> : <Archive />}
        </Button>
        {project.entryCount === 0 && (
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Projekt löschen"
            title="Löschen"
            onClick={() => {
              if (window.confirm(`«${project.name}» endgültig löschen?`)) {
                removeProject.mutate({ id: project.id })
              }
            }}
          >
            <Trash2 />
          </Button>
        )}
      </div>
      <span className="w-18 shrink-0 text-right text-sm tabular-nums">
        {formatDuration(seconds)} h
      </span>
    </li>
  )
}
