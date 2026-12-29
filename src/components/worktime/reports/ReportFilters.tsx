import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import FilterRow from '@/components/admin/ui/FilterRow'
import Select from '@/components/admin/ui/select/Select'
import SelectGroup from '@/components/admin/ui/select/SelectGroup'
import SelectGroupLabel from '@/components/admin/ui/select/SelectGroupLabel'
import SelectItem from '@/components/admin/ui/select/SelectItem'
import useUsers from '@/hooks/worktime/useUsers'
import type SelectOption from '@/interfaces/admin/SelectOption'
import clientsQuery from '@/methods/worktime/queries/clientsQuery'
import projectsQuery from '@/methods/worktime/queries/projectsQuery'

const route = getRouteApi('/admin/worktime/reports')

interface Props {
  showReset?: boolean
  // The PDF report button, at the end of the row.
  action?: ReactNode
}

// The quiet filter row of the report: client, project (of the chosen
// client) and, with several accounts, person. All of it lives in the URL.
export default function ReportFilters({ showReset = true, action }: Props) {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const clients = useQuery(clientsQuery({ includeArchived: true }))
  const projects = useQuery(
    projectsQuery({ includeArchived: true, clientId: search.clientId })
  )
  const { users, several } = useUsers()

  const setSearch = (patch: Partial<typeof search>) => {
    void navigate({ search: (current) => ({ ...current, ...patch }) })
  }

  const active = Boolean(search.clientId || search.projectId || search.userId)

  const clientItems: SelectOption[] = [
    { value: 'all', label: 'Alle Kunden' },
    ...(clients.data ?? []).map((client) => ({
      value: client.id,
      label: client.name
    }))
  ]

  const projectLabel = (project: { name: string; archivedAt: Date | null }) =>
    project.archivedAt ? `${project.name} (archiviert)` : project.name
  const projectItems: SelectOption[] = [
    { value: 'all', label: 'Alle Projekte' },
    ...(projects.data ?? []).map((project) => ({
      value: project.id,
      label: projectLabel(project)
    }))
  ]
  const byClient = Map.groupBy(
    projects.data ?? [],
    (project) => project.client.name
  )

  const userItems: SelectOption[] = [
    { value: 'all', label: 'Alle Personen' },
    ...users.map((user) => ({ value: user.id, label: user.name }))
  ]

  return (
    <FilterRow
      action={action}
      onReset={
        active && showReset
          ? () =>
              setSearch({
                clientId: undefined,
                projectId: undefined,
                userId: undefined
              })
          : undefined
      }
    >
      <Select
        variant="quiet"
        aria-label="Kunde"
        className="min-w-40"
        value={search.clientId ?? 'all'}
        items={clientItems}
        onValueChange={(value) =>
          setSearch({
            clientId: value === 'all' ? undefined : value,
            projectId: undefined
          })
        }
      />
      <Select
        variant="quiet"
        aria-label="Projekt"
        className="min-w-40"
        value={search.projectId ?? 'all'}
        items={projectItems}
        onValueChange={(value) =>
          setSearch({ projectId: value === 'all' ? undefined : value })
        }
      >
        <SelectItem value="all">Alle Projekte</SelectItem>
        {[...byClient].map(([client, items]) => (
          <SelectGroup key={client}>
            <SelectGroupLabel>{client}</SelectGroupLabel>
            {items.map((project) => (
              <SelectItem key={project.id} value={project.id}>
                {projectLabel(project)}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </Select>
      {several && (
        <Select
          variant="quiet"
          aria-label="Person"
          className="min-w-40"
          value={search.userId ?? 'all'}
          items={userItems}
          onValueChange={(value) =>
            setSearch({ userId: value === 'all' ? undefined : value })
          }
        />
      )}
    </FilterRow>
  )
}
