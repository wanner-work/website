import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { Plus, Search } from 'lucide-react'
import { useState } from 'react'
import orpc from '@/api/orpc'
import ProjectSelect from '@/components/worktime/projects/ProjectSelect'
import Button from '@/components/worktime/ui/Button'
import Card from '@/components/worktime/ui/Card'
import Empty from '@/components/worktime/ui/Empty'
import PageHeader from '@/components/worktime/ui/PageHeader'
import PeriodNav from '@/components/worktime/ui/PeriodNav'
import Segmented from '@/components/worktime/ui/Segmented'
import useNow from '@/hooks/worktime/useNow'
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
  const entries = useQuery(
    orpc.entries.list.queryOptions({
      input: searching
        ? {
            search: search.search,
            projectIds: search.projectId ? [search.projectId] : undefined,
            limit: 300
          }
        : {
            from: range.from,
            to: range.to,
            projectIds: search.projectId ? [search.projectId] : undefined
          },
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

      <div className="flex flex-wrap items-center gap-3">
        {!searching && (
          <>
            <Segmented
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
        <div className="flex h-8 items-center gap-2 border border-line bg-surface px-3 text-xs">
          <Search className="size-3.5 text-muted" />
          <input
            type="search"
            value={search.search ?? ''}
            onChange={(event) =>
              setSearch({ search: event.target.value || undefined })
            }
            placeholder="Suchen in allen Einträgen"
            aria-label="Suchen"
            className="w-52 bg-transparent outline-none placeholder:text-faint"
          />
        </div>
        <ProjectSelect
          size="sm"
          includeArchived
          value={search.projectId ?? ''}
          onChange={(projectId) => setSearch({ projectId })}
          placeholder="Alle Projekte"
          className="w-48"
        />
        {search.projectId && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setSearch({ projectId: undefined })}
          >
            Filter zurücksetzen
          </Button>
        )}
      </div>

      {entries.data?.length === 0 ? (
        <Empty
          title={
            searching
              ? 'Keine Einträge gefunden.'
              : 'In diesem Zeitraum ist nichts erfasst.'
          }
        />
      ) : (
        <div className="flex flex-col gap-4">
          {[...days].map(([day, items]) => (
            <Card key={day} padding="sm">
              <header className="flex items-baseline justify-between px-3 pt-2 pb-3">
                <h2 className="text-base">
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
            </Card>
          ))}
        </div>
      )}

      <EntryDialog open={creating} onClose={() => setCreating(false)} />
    </div>
  )
}
