import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import ChangeFigure from '@/components/admin/figure/ChangeFigure'
import DurationFigure from '@/components/admin/figure/DurationFigure'
import PeriodNavigation from '@/components/admin/period/PeriodNavigation'
import Empty from '@/components/admin/ui/Empty'
import List from '@/components/admin/ui/list/List'
import ListLink from '@/components/admin/ui/list/ListLink'
import ListMore from '@/components/admin/ui/list/ListMore'
import ListSkeleton from '@/components/admin/ui/ListSkeleton'
import Skeleton from '@/components/admin/ui/Skeleton'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import BarChart from '@/components/worktime/charts/BarChart'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import RANGES from '@/constants/worktime/RANGES'
import usePeriod from '@/hooks/admin/usePeriod'
import useSessionUser from '@/hooks/auth/useSessionUser'
import useNow from '@/hooks/worktime/useNow'
import usePeriodPrefetch from '@/hooks/worktime/usePeriodPrefetch'
import usePeriodSummary from '@/hooks/worktime/usePeriodSummary'
import useTimer from '@/hooks/worktime/useTimer'
import getPeriodRange from '@/methods/admin/period/getPeriodRange'
import cn from '@/methods/ui/cn'
import periodSummaryQuery from '@/methods/worktime/queries/periodSummaryQuery'
import type RangeKind from '@/types/admin/RangeKind'

const VIEWS: RangeKind[] = ['week', 'month', 'year']

const tooltips = {
  week: 'EEEE, d. MMMM',
  month: 'EEEE, d. MMMM',
  year: 'MMMM yyyy'
}

const emptyTexts = {
  week: 'Noch keine Zeit in dieser Woche.',
  month: 'Noch keine Zeit in diesem Monat.',
  year: 'Noch keine Zeit in diesem Jahr.'
}

// The period block of the dashboard: one hairline frame with the total and
// the change above the chart on the left and the projects of the period on
// the right, all from one settled snapshot. Below lg the projects follow
// under the chart inside the same frame.
export default function PeriodSection() {
  const period = usePeriod({ views: ['week', 'month', 'year'] })
  const queryClient = useQueryClient()
  const user = useSessionUser()
  const { running } = useTimer()
  const now = useNow(true, 30_000)
  const view: RangeKind =
    period.view === 'month' || period.view === 'year' ? period.view : 'week'
  const range = getPeriodRange({ view, anchor: now, offset: period.offset })
  const userIds = user ? [user.id] : undefined
  const { settled } = usePeriodSummary({
    view,
    offset: period.offset,
    range,
    userIds,
    running: Boolean(running)
  })
  const [expandedFor, setExpandedFor] = useState<string | null>(null)

  useEffect(() => {
    if (!user) {
      return
    }

    const ids = [user.id]

    for (const other of VIEWS) {
      if (other === view) {
        continue
      }

      void queryClient.prefetchQuery(
        periodSummaryQuery(queryClient, {
          view: other,
          offset: period.offset,
          range: getPeriodRange({
            view: other,
            anchor: Date.now(),
            offset: period.offset
          }),
          userIds: ids,
          background: true
        })
      )
    }
  }, [queryClient, user, view, period.offset])

  usePeriodPrefetch({
    enabled: Boolean(settled.data) && !settled.stale,
    offset: period.offset,
    signature: `${view}:${user?.id ?? ''}`,
    prefetch: (client, nextOffset) => {
      void client.prefetchQuery(
        periodSummaryQuery(client, {
          view,
          offset: nextOffset,
          range: getPeriodRange({
            view,
            anchor: Date.now(),
            offset: nextOffset
          }),
          userIds: user ? [user.id] : undefined,
          background: true
        })
      )
    }
  })

  const settledView =
    settled.params.view === 'month' || settled.params.view === 'year'
      ? settled.params.view
      : 'week'
  const settledRange = settled.params.range
  const settledOffset = settled.params.offset
  const summary = settled.data?.summary
  const previousSeconds = settled.data?.previousSeconds ?? 0
  const projects = summary?.projects ?? []
  const series = summary?.series ?? []
  const highlight = series.findIndex(
    (point, index) =>
      point.start.getTime() <= now &&
      (series[index + 1]?.start.getTime() ?? settledRange.to.getTime()) > now
  )
  const signature = `${settledView}:${settledOffset}`
  const expanded = expandedFor === signature
  const visibleProjects = expanded ? projects : projects.slice(0, 5)
  const emptyText =
    settledOffset === 0
      ? emptyTexts[settledView]
      : 'Noch keine Zeit in diesem Zeitraum.'

  return (
    <div className="flex flex-col gap-6">
      <PeriodNavigation period={period} />
      <div
        className={cn(
          'grid grid-cols-1 border border-line transition-opacity duration-200 lg:grid-cols-12',
          settled.stale && 'opacity-60'
        )}
      >
        <div className="border-b border-line px-4 py-5 md:px-5 lg:col-span-7 lg:col-start-1 lg:row-start-1">
          {settled.pending ? (
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <Skeleton className="h-14 w-44 md:h-18 md:w-60" />
              <Skeleton className="h-4 w-16" />
            </div>
          ) : (
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <DurationFigure seconds={summary?.seconds ?? 0} size="summary" />
              {previousSeconds > 0 && (
                <div className="flex items-center gap-0.5">
                  <ChangeFigure
                    current={summary?.seconds ?? 0}
                    previous={previousSeconds}
                  />
                  <InfoTip label="Vergleich">
                    Die Veränderung vergleicht die Zeit dieser Periode mit der
                    Zeit bis zum gleichen Zeitpunkt der Vorperiode.
                  </InfoTip>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="border-b border-line px-4 py-5 md:px-5 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:border-b-0">
          {settled.pending ? (
            <Skeleton className="h-chart w-full" />
          ) : (
            <BarChart
              series={series}
              tick={RANGES[settledView].tick}
              tooltip={tooltips[settledView]}
              highlight={highlight}
            />
          )}
        </div>
        <div className="flex items-center border-b border-line px-4 py-4 md:px-5 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:border-l">
          <h2 className="text-body font-medium">Projekte</h2>
        </div>
        <div className="flex flex-col border-line lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:border-l">
          {settled.pending ? (
            <ListSkeleton rows={4} lines={2} flush />
          ) : projects.length === 0 ? (
            <Empty layout="panel" title={emptyText} className="flex-1" />
          ) : (
            <List flush>
              {visibleProjects.map((project) => (
                <ListLink
                  key={project.id}
                  to="/admin/worktime/entries"
                  search={{
                    period: settledView,
                    offset: settledOffset,
                    projectId: project.id,
                    userId: user?.id
                  }}
                  leading={<ProjectDot color={project.color} />}
                  title={project.name}
                  subtitle={project.clientName}
                  aside={<DurationFigure seconds={project.seconds} unit="h" />}
                />
              ))}
              {projects.length > 5 && (
                <ListMore
                  expanded={expanded}
                  onToggle={() => setExpandedFor(expanded ? null : signature)}
                />
              )}
            </List>
          )}
        </div>
      </div>
    </div>
  )
}
