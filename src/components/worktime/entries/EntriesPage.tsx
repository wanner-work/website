import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import DurationFigure from '@/components/admin/figure/DurationFigure'
import PeriodNavigation from '@/components/admin/period/PeriodNavigation'
import Button from '@/components/admin/ui/Button'
import Empty from '@/components/admin/ui/Empty'
import FilterRow from '@/components/admin/ui/FilterRow'
import FilterSearch from '@/components/admin/ui/FilterSearch'
import ListHeading from '@/components/admin/ui/list/ListHeading'
import ListMore from '@/components/admin/ui/list/ListMore'
import ListSkeleton from '@/components/admin/ui/ListSkeleton'
import PageHeader from '@/components/admin/ui/PageHeader'
import Select from '@/components/admin/ui/select/Select'
import Skeleton from '@/components/admin/ui/Skeleton'
import TableSkeleton from '@/components/admin/ui/TableSkeleton'
import ProjectSelect from '@/components/worktime/projects/ProjectSelect'
import usePeriod from '@/hooks/admin/usePeriod'
import useSettled from '@/hooks/admin/useSettled'
import useNow from '@/hooks/worktime/useNow'
import usePeriodPrefetch from '@/hooks/worktime/usePeriodPrefetch'
import useUsers from '@/hooks/worktime/useUsers'
import cn from '@/methods/ui/cn'
import findOverlapping from '@/methods/worktime/entries/findOverlapping'
import formatDate from '@/methods/worktime/format/formatDate'
import boundsQuery from '@/methods/worktime/queries/boundsQuery'
import entriesQuery from '@/methods/worktime/queries/entriesQuery'
import getBoundsInput from '@/methods/worktime/queries/getBoundsInput'
import getEntriesInput from '@/methods/worktime/queries/getEntriesInput'
import type PeriodView from '@/types/admin/PeriodView'
import type EntryItem from '@/types/worktime/EntryItem'
import EntryDialog from './EntryDialog'
import EntryTable from './EntryTable'

const route = getRouteApi('/admin/worktime/entries')
const VIEWS: PeriodView[] = ['week', 'month', 'year', 'all', 'custom']

// How many day groups a long period shows at first and adds per «Mehr
// anzeigen».
const CAP = 7

export default function EntriesPage() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const { users, several } = useUsers()
  const bounds = useQuery(boundsQuery(getBoundsInput(search)))
  const boundsReady = bounds.data !== undefined && !bounds.isPlaceholderData
  const period = usePeriod({
    views: VIEWS,
    defaultView: 'week',
    bounds: bounds.data
  })
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<EntryItem>()
  const [more, setMore] = useState<{ signature: string; limit: number }>()
  const [text, setText] = useState(search.search ?? '')
  const written = useRef(search.search ?? '')
  const input = getEntriesInput(search, bounds.data)
  const waitBounds = period.view === 'all' && !boundsReady
  const entries = useQuery({ ...entriesQuery(input), enabled: !waitBounds })
  const settled = useSettled(entries, input)
  const data = settled.data ?? []
  const hasRunning = data.some((entry) => !entry.endedAt)
  const now = useNow(hasRunning)

  useEffect(() => {
    const current = search.search ?? ''

    if (current !== written.current) {
      written.current = current
      setText(current)
    }
  }, [search.search])

  useEffect(() => {
    const value = text.trim()

    if (value === (search.search ?? '')) {
      return
    }

    const timer = window.setTimeout(() => {
      written.current = value
      void navigate({
        search: (current) => ({ ...current, search: value || undefined }),
        replace: true
      })
    }, 250)

    return () => window.clearTimeout(timer)
  }, [text, search.search, navigate])

  const update = (patch: Partial<typeof search>) => {
    void navigate({ search: (current) => ({ ...current, ...patch }) })
  }

  const resetFilters = () => {
    written.current = ''
    setText('')
    update({
      search: undefined,
      projectId: undefined,
      clientId: undefined,
      userId: undefined
    })
  }

  usePeriodPrefetch({
    enabled:
      Boolean(settled.data) &&
      !settled.stale &&
      period.view !== 'custom' &&
      period.view !== 'all',
    offset: period.offset,
    signature: `${period.view}:${search.projectId ?? ''}:${search.clientId ?? ''}:${search.userId ?? ''}:${search.search ?? ''}`,
    prefetch: (queryClient, nextOffset) => {
      void queryClient.prefetchQuery(
        entriesQuery(
          getEntriesInput({ ...search, offset: nextOffset }, bounds.data),
          { background: true }
        )
      )
    }
  })

  const active = Boolean(
    search.search?.trim() ||
    search.projectId ||
    search.clientId ||
    search.userId
  )
  const userItems = [
    { value: '__all__', label: 'Alle Personen' },
    ...users.map((user) => ({ value: user.id, label: user.name }))
  ]
  const secondsOf = (entry: EntryItem) =>
    entry.endedAt
      ? entry.seconds
      : Math.max(0, Math.floor((now - entry.startedAt.getTime()) / 1000))
  const total = data.reduce((sum, entry) => sum + secondsOf(entry), 0)
  const clients = new Set(data.map((entry) => entry.client.id))
  const showClients = clients.size > 1
  const days = [
    ...Map.groupBy(data, (entry) => formatDate(entry.startedAt, 'yyyy-MM-dd'))
  ]
  const overlapping = findOverlapping(data)
  const signature = `${period.view}:${period.offset}:${period.range.fromDay}:${period.range.toDay}:${search.search ?? ''}:${search.projectId ?? ''}:${search.clientId ?? ''}:${search.userId ?? ''}`
  const limit = more?.signature === signature ? more.limit : CAP
  const visible = days.slice(0, limit)
  const allShown = limit >= days.length
  const isEmpty = !settled.pending && data.length === 0

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Einträge">
        <Button variant="primary" onClick={() => setCreating(true)}>
          <Plus /> Zeit nachtragen
        </Button>
      </PageHeader>

      <div className="flex flex-col gap-4">
        <PeriodNavigation period={period} />
        <FilterRow onReset={active && !isEmpty ? resetFilters : undefined}>
          <FilterSearch
            label="Einträge durchsuchen"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="In diesem Zeitraum suchen"
            className="w-full sm:w-64"
          />
          <ProjectSelect
            variant="quiet"
            includeArchived
            clearable
            placeholder="Alle Projekte"
            value={search.projectId ?? ''}
            onChange={(projectId) =>
              update({ projectId: projectId || undefined })
            }
            className="w-full sm:w-auto sm:min-w-40"
          />
          {several && (
            <Select
              variant="quiet"
              aria-label="Person"
              className="w-full sm:w-auto sm:min-w-40"
              value={search.userId ?? '__all__'}
              items={userItems}
              onValueChange={(userId) =>
                update({
                  userId: userId === '__all__' ? undefined : userId
                })
              }
            />
          )}
        </FilterRow>
      </div>

      {settled.pending ? (
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-5 w-16" />
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <Skeleton className="h-5 w-56" />
              <Skeleton className="h-5 w-14" />
            </div>
            <TableSkeleton
              rows={4}
              columns={several ? 5 : 4}
              cue
              className="max-md:hidden"
            />
            <ListSkeleton rows={4} className="md:hidden" />
          </div>
        </div>
      ) : data.length === 0 ? (
        <Empty
          title={
            active
              ? 'Keine Einträge gefunden.'
              : 'In diesem Zeitraum ist nichts erfasst.'
          }
          role={active ? 'status' : undefined}
        >
          {active ? (
            <Button variant="secondary" onClick={resetFilters}>
              Filter zurücksetzen
            </Button>
          ) : (
            <Button variant="secondary" onClick={() => setCreating(true)}>
              <Plus /> Zeit nachtragen
            </Button>
          )}
        </Empty>
      ) : (
        <div
          className={cn(
            'flex flex-col gap-8 transition-opacity duration-200',
            settled.stale && 'opacity-60'
          )}
        >
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm text-muted">Total</span>
            <DurationFigure seconds={total} size="lead" />
          </div>
          <div className="flex flex-col gap-8">
            {visible.map(([day, items], index) => (
              <section
                key={day}
                className="animate-enter motion-reduce:animate-none"
              >
                <ListHeading
                  title={formatDate(items[0]!.startedAt, 'EEEE, d. MMMM yyyy')}
                  aside={
                    <DurationFigure
                      seconds={items.reduce(
                        (sum, entry) => sum + secondsOf(entry),
                        0
                      )}
                    />
                  }
                />
                <EntryTable
                  entries={items}
                  overlapping={overlapping}
                  showClients={showClients}
                  onEdit={setEditing}
                  now={now}
                  compact={index > 0}
                />
              </section>
            ))}
          </div>
          {days.length > CAP && (
            <ul>
              <ListMore
                expanded={allShown}
                onToggle={() =>
                  setMore(
                    allShown ? undefined : { signature, limit: limit + CAP }
                  )
                }
              />
            </ul>
          )}
        </div>
      )}

      <EntryDialog open={creating} onClose={() => setCreating(false)} />
      <EntryDialog
        open={Boolean(editing)}
        entry={editing}
        onClose={() => setEditing(undefined)}
      />
    </div>
  )
}
