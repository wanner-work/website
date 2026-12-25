import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import orpc from '@/api/orpc'
import Button from '@/components/admin/ui/Button'
import FilterBar from '@/components/admin/ui/FilterBar'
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

  const active = [
    search.clientId,
    search.projectIds?.length,
    search.userId
  ].filter(Boolean).length

  return (
    <FilterBar
      aside={
        active > 0 && (
          <>
            <span className="font-mono text-meta text-faint">
              {active} Filter aktiv
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                setSearch({
                  clientId: undefined,
                  projectIds: undefined,
                  userId: undefined
                })
              }
            >
              Zurücksetzen
            </Button>
          </>
        )
      }
      fields={
        <>
          <Select
            size="lg"
            bare
            value={search.clientId ?? ''}
            onChange={(event) =>
              setSearch({
                clientId: event.target.value || undefined,
                projectIds: undefined
              })
            }
            aria-label="Kunde"
          >
            <option value="">Alle Kunden</option>
            {clients.data?.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </Select>
          <Select
            size="lg"
            bare
            value={search.projectIds?.[0] ?? ''}
            onChange={(event) =>
              setSearch({
                projectIds: event.target.value
                  ? [event.target.value]
                  : undefined
              })
            }
            aria-label="Projekt"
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
              size="lg"
              bare
              value={search.userId ?? ''}
              onChange={(event) =>
                setSearch({ userId: event.target.value || undefined })
              }
              aria-label="Person"
            >
              <option value="">Alle Personen</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </Select>
          )}
        </>
      }
    >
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
    </FilterBar>
  )
}
