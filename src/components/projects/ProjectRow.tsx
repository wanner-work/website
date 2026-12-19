import { Link } from '@tanstack/react-router'
import { Archive, ArchiveRestore, Pencil, Trash2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import ProjectDot from '@/components/ui/ProjectDot'
import useCatalogMutations from '@/hooks/useCatalogMutations'
import formatDuration from '@/methods/format/formatDuration'
import cn from '@/methods/ui/cn'
import type ProjectItem from '@/types/ProjectItem'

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
        'group flex items-center gap-3 rounded-2xl bg-raised/60 py-2 pr-2 pl-4 transition hover:bg-raised',
        project.archivedAt && 'opacity-50'
      )}
    >
      <ProjectDot color={project.color} size="md" />
      <Link
        to="/entries"
        search={{ projectId: project.id, kind: 'month' }}
        className="min-w-0 flex-1 truncate text-sm hover:underline"
      >
        {project.name}
      </Link>
      <span className="text-xs text-muted tabular-nums">
        {formatDuration(seconds)} h
      </span>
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
    </li>
  )
}
