import { useQuery } from '@tanstack/react-query'
import Select from '@/components/admin/ui/select/Select'
import SelectGroup from '@/components/admin/ui/select/SelectGroup'
import SelectGroupLabel from '@/components/admin/ui/select/SelectGroupLabel'
import SelectItem from '@/components/admin/ui/select/SelectItem'
import ProjectDot from '@/components/clients/ProjectDot'
import type SelectOption from '@/interfaces/admin/SelectOption'
import type SelectOptionGroup from '@/interfaces/admin/SelectOptionGroup'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import type ProjectItem from '@/types/clients/ProjectItem'

interface Props {
  id?: string
  value: string
  onChange: (projectId: string) => void
  includeArchived?: boolean
  placeholder?: string
  // The placeholder can be chosen again, e.g. «Alle Projekte» in a filter.
  clearable?: boolean
  variant?: 'field' | 'quiet'
  size?: 'sm' | 'md' | 'lg'
  'aria-label'?: string
  className?: string
}

// Projects grouped by client, each with its colour dot. A rebuild on the
// Select kit so the trigger and popup match every other select in the admin.
export default function ProjectSelect({
  id,
  value,
  onChange,
  includeArchived,
  placeholder = 'Projekt wählen',
  clearable,
  variant = 'field',
  size = 'md',
  'aria-label': ariaLabel = 'Projekt',
  className
}: Props) {
  const projects = useQuery(
    projectsQuery({ includeArchived: includeArchived || undefined })
  )
  const groups = Map.groupBy(
    projects.data ?? [],
    (project) => project.client.id
  )
  const label = (project: ProjectItem) =>
    project.archivedAt ? `${project.name} (archiviert)` : project.name
  const items: (SelectOption | SelectOptionGroup)[] = [
    { value: '', label: placeholder },
    ...[...groups].map(([, list]) => ({
      label: list[0]!.client.name,
      items: list.map((project) => ({
        value: project.id,
        label: label(project)
      }))
    }))
  ]

  return (
    <Select
      id={id}
      value={value}
      onValueChange={onChange}
      items={items}
      placeholder={placeholder}
      variant={variant}
      size={size}
      aria-label={ariaLabel}
      className={className}
    >
      {clearable && <SelectItem value="">{placeholder}</SelectItem>}
      {[...groups].map(([clientId, list]) => (
        <SelectGroup key={clientId}>
          <SelectGroupLabel>{list[0]!.client.name}</SelectGroupLabel>
          {list.map((project) => (
            <SelectItem key={project.id} value={project.id}>
              <span className="inline-flex min-w-0 items-center gap-2">
                <ProjectDot color={project.color} />
                <span className="truncate">{label(project)}</span>
              </span>
            </SelectItem>
          ))}
        </SelectGroup>
      ))}
    </Select>
  )
}
