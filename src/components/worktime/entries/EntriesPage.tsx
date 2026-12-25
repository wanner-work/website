import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import orpc from '@/api/orpc'
import Button from '@/components/admin/ui/Button'
import Empty from '@/components/admin/ui/Empty'
import FilterBar from '@/components/admin/ui/FilterBar'
import FilterSearch from '@/components/admin/ui/FilterSearch'
import PageHeader from '@/components/admin/ui/PageHeader'
import Segmented from '@/components/admin/ui/Segmented'
import Select from '@/components/admin/ui/Select'
import ProjectSelect from '@/components/worktime/projects/ProjectSelect'
import PeriodNav from '@/components/worktime/ui/PeriodNav'
import useNow from '@/hooks/worktime/useNow'
import useUsers from '@/hooks/worktime/useUsers'
import findOverlapping from '@/methods/worktime/entries/findOverlapping'
import formatDate from '@/methods/worktime/format/formatDate'
import formatDuration from '@/methods/worktime/format/formatDuration'
import formatRange from '@/methods/worktime/time/formatRange'
import getRange from '@/methods/worktime/time/getRange'
import EntryDialog from './EntryDialog'
import EntryTable from './EntryTable'

const route = getRouteApi('/admin/worktime/entries')

export default function EntriesPage() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const [creating, setCreating] = useState(false)
  const kind = search.kind ?? 'week'
  const offset = search.offset ?? 0
  const searching = Boolean(search.search?.trim())
  const now = useNow(false)
  const range = getRange(kind, now, offset)
  const { users, several } = useUsers()
  const filters = {
    projectIds: search.projectId ? [search.projectId] : undefined,
    userIds: search.userId ? [search.userId] : undefined
  }
  const active = [searching, search.projectId, search.userId].filter(
    Boolean
  ).length
  const entries = useQuery(
    orpc.worktime.entries.list.queryOptions({
      input: searching
        ? { search: search.search, ...filters, limit: 300 }
        : { from: range.from, to: range.to, ...filters },
      placeholderData: (previous) => previous
    })
  )
  const days = Map.groupBy(entries.data ?? [], (entry) =>
    formatDate(entry.startedAt, 'yyyy-MM-dd')
  )
  const overlapping = findOverlapping(entries.data ?? [])
  const total = (entries.data ?? []).reduce(
    (sum, entry) => sum + entry.seconds,
    0
  )

  const setSearch = (patch: Partial<typeof search>) => {
    void navigate({ search: (current) => ({ ...current, ...patch }) })
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Einträge"
        description={`${formatDuration(total)} h in ${entries.data?.length ?? 0} Einträgen${overlapping.size > 0 ? ` · ${overlapping.size} überschneiden sich` : ''}`}
      >
        <Button variant="primary" onClick={() => setCreating(true)}>
          <Plus /> Nachtragen
        </Button>
      </PageHeader>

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
                    search: undefined,
                    projectId: undefined,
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
            <FilterSearch
              label="Suchen"
              value={search.search ?? ''}
              onChange={(event) =>
                setSearch({ search: event.target.value || undefined })
              }
              placeholder="Suchen in allen Einträgen"
            />
            <ProjectSelect
              size="lg"
              bare
              includeArchived
              clearable
              value={search.projectId ?? ''}
              onChange={(projectId) =>
                setSearch({ projectId: projectId || undefined })
              }
              placeholder="Alle Projekte"
            />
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
        {searching ? (
          <p className="flex h-11 items-center bg-background px-4 text-sm text-muted">
            Suche in allen Einträgen, ohne Zeitraum
          </p>
        ) : (
          <>
            <Segmented
              bare
              label="Zeitraum"
              value={kind}
              onChange={(value) => setSearch({ kind: value, offset: 0 })}
              options={[
                { value: 'week', label: 'Woche' },
                { value: 'month', label: 'Monat' }
              ]}
            />
            <PeriodNav
              label={formatRange(kind, range.from, range.to)}
              onPrevious={() => setSearch({ offset: offset - 1 })}
              onNext={() => setSearch({ offset: offset + 1 })}
              onToday={
                offset === 0 ? undefined : () => setSearch({ offset: 0 })
              }
            />
          </>
        )}
      </FilterBar>

      {entries.data?.length === 0 ? (
        <Empty
          title={
            searching
              ? 'Keine Einträge gefunden.'
              : 'In diesem Zeitraum ist nichts erfasst.'
          }
        />
      ) : (
        <div className="flex flex-col gap-10">
          {[...days].map(([day, items]) => (
            <section key={day} className="animate-enter">
              <header className="flex items-baseline justify-between border-b border-line px-2 pb-3">
                <h2 className="text-body font-medium">
                  {formatDate(items[0]!.startedAt, 'EEEE, d. MMMM yyyy')}
                </h2>
                <span className="text-sm text-muted tabular-nums">
                  {formatDuration(
                    items.reduce((sum, entry) => sum + entry.seconds, 0)
                  )}{' '}
                  h
                </span>
              </header>
              <EntryTable entries={items} overlapping={overlapping} compact />
            </section>
          ))}
        </div>
      )}

      <EntryDialog open={creating} onClose={() => setCreating(false)} />
    </div>
  )
}
