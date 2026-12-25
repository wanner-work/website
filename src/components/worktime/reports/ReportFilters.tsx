import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import orpc from '@/api/orpc'
import Input from '@/components/admin/ui/Input'
import Segmented from '@/components/admin/ui/Segmented'
import Select from '@/components/admin/ui/Select'
import PeriodNav from '@/components/worktime/ui/PeriodNav'
import useUsers from '@/hooks/worktime/useUsers'
import formatDate from '@/methods/worktime/format/formatDate'
import formatRange from '@/methods/worktime/time/formatRange'
import type getReportRange from '@/methods/worktime/time/getReportRange'

interface Props {
  range: ReturnType<typeof getReportRange>
}

const route = getRouteApi('/admin/worktime/reports')

export default function ReportFilters({ range }: Props) {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const kind = search.kind ?? 'month'
  const offset = search.offset ?? 0
  const clients = useQuery(
    orpc.worktime.clients.list.queryOptions({
      input: { includeArchived: true }
    })
  )
  const projects = useQuery(
    orpc.worktime.projects.list.queryOptions({
      input: { includeArchived: true, clientId: search.clientId }
    })
  )
  const { users, several } = useUsers()

  const setSearch = (patch: Partial<typeof search>) => {
    void navigate({ search: (current) => ({ ...current, ...patch }) })
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Segmented
        label="Zeitraum"
        value={kind}
        onChange={(value) =>
          setSearch({
            kind: value,
            offset: 0,
            from:
              value === 'custom'
                ? formatDate(range.from, 'yyyy-MM-dd')
                : undefined,
            to:
              value === 'custom'
                ? formatDate(range.to.getTime() - 1, 'yyyy-MM-dd')
                : undefined
          })
        }
        options={[
          { value: 'week', label: 'Woche' },
          { value: 'month', label: 'Monat' },
          { value: 'year', label: 'Jahr' },
          { value: 'custom', label: 'Frei' }
        ]}
      />
      {kind === 'custom' ? (
        <div className="flex items-center gap-2">
          <Input
            type="date"
            value={search.from ?? ''}
            onChange={(event) => setSearch({ from: event.target.value })}
            aria-label="Von"
            size="sm"
            className="w-40"
          />
          <span className="text-muted">–</span>
          <Input
            type="date"
            value={search.to ?? ''}
            onChange={(event) => setSearch({ to: event.target.value })}
            aria-label="Bis"
            size="sm"
            className="w-40"
          />
        </div>
      ) : (
        <PeriodNav
          label={formatRange(kind, range.from, range.to)}
          onPrevious={() => setSearch({ offset: offset - 1 })}
          onNext={() => setSearch({ offset: offset + 1 })}
          onToday={offset === 0 ? undefined : () => setSearch({ offset: 0 })}
        />
      )}
      <Select
        size="sm"
        value={search.clientId ?? ''}
        onChange={(event) =>
          setSearch({
            clientId: event.target.value || undefined,
            projectIds: undefined
          })
        }
        aria-label="Kunde"
        className="w-52"
      >
        <option value="">Alle Kunden</option>
        {clients.data?.map((client) => (
          <option key={client.id} value={client.id}>
            {client.name}
          </option>
        ))}
      </Select>
      <Select
        size="sm"
        value={search.projectIds?.[0] ?? ''}
        onChange={(event) =>
          setSearch({
            projectIds: event.target.value ? [event.target.value] : undefined
          })
        }
        aria-label="Projekt"
        className="w-52"
      >
        <option value="">Alle Projekte</option>
        {projects.data?.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
            {search.clientId ? '' : ` · ${project.client.name}`}
          </option>
        ))}
      </Select>
      {several && (
        <Select
          size="sm"
          value={search.userId ?? ''}
          onChange={(event) =>
            setSearch({ userId: event.target.value || undefined })
          }
          aria-label="Person"
          className="w-44"
        >
          <option value="">Alle Personen</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </Select>
      )}
    </div>
  )
}
