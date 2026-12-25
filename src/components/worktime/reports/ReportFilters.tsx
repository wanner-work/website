import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import orpc from '@/api/orpc'
import Input from '@/components/admin/ui/Input'
import Segmented from '@/components/admin/ui/Segmented'
import Select from '@/components/admin/ui/Select'
import PeriodNav from '@/components/worktime/ui/PeriodNav'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import useUsers from '@/hooks/worktime/useUsers'
import cn from '@/methods/ui/cn'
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
  const selected = new Set(search.projectIds ?? [])
  const { users, several } = useUsers()

  const setSearch = (patch: Partial<typeof search>) => {
    void navigate({ search: (current) => ({ ...current, ...patch }) })
  }

  return (
    <div className="flex flex-col gap-4">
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
      {projects.data && projects.data.length > 1 && (
        <div className="flex flex-wrap gap-2" aria-label="Projekte">
          {projects.data.map((project) => {
            const active = selected.has(project.id)

            return (
              <button
                key={project.id}
                type="button"
                aria-pressed={active}
                data-ruido="toggle"
                onClick={() => {
                  const next = new Set(selected)

                  if (active) {
                    next.delete(project.id)
                  } else {
                    next.add(project.id)
                  }

                  setSearch({ projectIds: next.size ? [...next] : undefined })
                }}
                className={cn(
                  'inline-flex h-8 cursor-pointer items-center gap-2 border px-3 text-xs transition',
                  active
                    ? 'border-foreground/40 bg-surface text-foreground'
                    : selected.size > 0
                      ? 'border-line text-faint hover:text-foreground'
                      : 'border-line text-muted hover:text-foreground'
                )}
              >
                <ProjectDot color={project.color} />
                {project.name}
                {!search.clientId && (
                  <span className="text-faint">{project.client.name}</span>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
