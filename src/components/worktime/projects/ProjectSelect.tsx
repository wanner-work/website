import { useQuery } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import Select from '@/components/admin/ui/Select'

interface Props {
  value: string
  onChange: (projectId: string) => void
  size?: 'sm' | 'md' | 'lg'
  includeArchived?: boolean
  placeholder?: string
  // The placeholder can be chosen again, e.g. «Alle Projekte» in a filter.
  clearable?: boolean
  bare?: boolean
  className?: string
}

// Projects grouped by client.
export default function ProjectSelect({
  value,
  onChange,
  size,
  includeArchived,
  placeholder = 'Projekt wählen',
  clearable,
  bare,
  className
}: Props) {
  const projects = useQuery(
    orpc.worktime.projects.list.queryOptions({ input: { includeArchived } })
  )
  const clients = Map.groupBy(
    projects.data ?? [],
    (project) => project.client.name
  )

  return (
    <Select
      size={size}
      bare={bare}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={className}
      aria-label="Projekt"
    >
      <option value="" disabled={!clearable}>
        {placeholder}
      </option>
      {[...clients].map(([client, items]) => (
        <optgroup key={client} label={client}>
          {items.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
              {project.archivedAt ? ' (archiviert)' : ''}
            </option>
          ))}
        </optgroup>
      ))}
    </Select>
  )
}
