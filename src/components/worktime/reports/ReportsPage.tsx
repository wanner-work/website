import { useMutation, useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { FileDown } from 'lucide-react'
import client from '@/api/client'
import PeriodNavigation from '@/components/admin/period/PeriodNavigation'
import Button from '@/components/admin/ui/Button'
import Empty from '@/components/admin/ui/Empty'
import PageHeader from '@/components/admin/ui/PageHeader'
import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import BarChart from '@/components/worktime/charts/BarChart'
import useErrorToast from '@/hooks/admin/useErrorToast'
import usePeriod from '@/hooks/admin/usePeriod'
import useSettled from '@/hooks/admin/useSettled'
import useToast from '@/hooks/admin/useToast'
import useNow from '@/hooks/worktime/useNow'
import usePeriodPrefetch from '@/hooks/worktime/usePeriodPrefetch'
import cn from '@/methods/ui/cn'
import boundsQuery from '@/methods/worktime/queries/boundsQuery'
import getBoundsInput from '@/methods/worktime/queries/getBoundsInput'
import getReportInput from '@/methods/worktime/queries/getReportInput'
import summaryQuery from '@/methods/worktime/queries/summaryQuery'
import type PeriodView from '@/types/admin/PeriodView'
import ReportBreakdown from './ReportBreakdown'
import ReportFilters from './ReportFilters'
import ReportSkeleton from './ReportSkeleton'
import ReportTotal from './ReportTotal'

const route = getRouteApi('/admin/worktime/reports')
const VIEWS: PeriodView[] = ['week', 'month', 'year', 'all', 'custom']

const ticks = { hour: 'HH', day: 'd', month: 'MMM', year: 'yyyy' }
const tooltips = {
  hour: "HH:00 'Uhr'",
  day: 'EEEE, d. MMMM',
  month: 'MMMM yyyy',
  year: 'yyyy'
}

export default function ReportsPage() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const bounds = useQuery(boundsQuery(getBoundsInput(search)))
  const boundsReady = bounds.data !== undefined && !bounds.isPlaceholderData
  const period = usePeriod({
    views: VIEWS,
    defaultView: 'month',
    bounds: bounds.data
  })
  const input = getReportInput(search, bounds.data)
  const waitBounds = period.view === 'all' && !boundsReady
  const summary = useQuery({ ...summaryQuery(input), enabled: !waitBounds })
  const settled = useSettled(summary, input)
  const now = useNow(false)

  usePeriodPrefetch({
    enabled:
      Boolean(settled.data) &&
      !settled.stale &&
      period.view !== 'custom' &&
      period.view !== 'all',
    offset: period.offset,
    signature: `${period.view}:${search.clientId ?? ''}:${search.projectId ?? ''}:${search.userId ?? ''}`,
    prefetch: (queryClient, nextOffset) => {
      void queryClient.prefetchQuery(
        summaryQuery(
          getReportInput({ ...search, offset: nextOffset }, bounds.data),
          { background: true }
        )
      )
    }
  })

  const { notify } = useToast()
  const onError = useErrorToast()
  const pdf = useMutation({
    mutationFn: () =>
      client.worktime.reports.pdf({
        from: period.range.from,
        to: period.range.to,
        clientId: search.clientId,
        projectIds: search.projectId ? [search.projectId] : undefined,
        userIds: search.userId ? [search.userId] : undefined
      }),
    onSuccess: (file) => {
      const url = URL.createObjectURL(file)
      const link = document.createElement('a')

      link.href = url
      link.download = file.name
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000)
      notify({
        tone: 'success',
        title: 'PDF-Rapport erstellt',
        description: file.name
      })
    },
    onError
  })

  const filtered = Boolean(search.clientId || search.projectId || search.userId)
  const resetFilters = () => {
    void navigate({
      search: (current) => ({
        ...current,
        clientId: undefined,
        projectId: undefined,
        userId: undefined
      })
    })
  }
  const selectClient = (clientId: string) => {
    void navigate({
      search: (current) => ({
        ...current,
        clientId,
        projectId: undefined
      })
    })
  }
  const openEntries = (projectId: string) => {
    if (period.view === 'all') {
      void navigate({
        to: '/admin/worktime/entries',
        search: {
          period: 'all',
          projectId,
          userId: search.userId
        }
      })

      return
    }

    const view = period.view === 'day' ? 'week' : period.view

    void navigate({
      to: '/admin/worktime/entries',
      search: {
        period: view,
        offset: period.offset,
        from: period.view === 'custom' ? period.range.fromDay : undefined,
        to: period.view === 'custom' ? period.range.toDay : undefined,
        projectId,
        userId: search.userId
      }
    })
  }

  const data = settled.data
  const empty = data !== undefined && data.seconds === 0
  const bucket = settled.params.bucket ?? 'day'
  const showClient = Boolean(
    data && !settled.params.clientIds?.length && data.clients.length > 1
  )
  const series = data?.series ?? []
  const highlight = series.findIndex(
    (point, index) =>
      point.start.getTime() <= now &&
      (series[index + 1]?.start.getTime() ?? settled.params.to.getTime()) > now
  )

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Auswertung" />

      <div className="flex flex-col gap-4">
        <PeriodNavigation period={period} />
        <ReportFilters
          showReset={!empty}
          action={
            <>
              <Button
                variant="primary"
                size="lg"
                sound=""
                className="justify-center sm:h-full"
                pending={pdf.isPending}
                disabled={period.view === 'all' && !boundsReady}
                onClick={() => pdf.mutate()}
              >
                <FileDown />{' '}
                {pdf.isPending ? 'Wird erstellt …' : 'PDF-Rapport erstellen'}
              </Button>
              <InfoTip label="PDF-Rapport" variant="button">
                Der Rapport enthält den gewählten Zeitraum und die Filter. Wähle
                einen Kunden, dann steht seine Adresse auf dem Rapport.
              </InfoTip>
            </>
          }
        />
      </div>

      {!data ? (
        <ReportSkeleton />
      ) : (
        <div
          aria-busy={settled.stale || undefined}
          className={cn(
            'flex flex-col gap-10 transition-opacity duration-200',
            settled.stale && 'pointer-events-none opacity-60'
          )}
        >
          {empty ? (
            <Empty
              role="status"
              title="Für diese Auswahl ist keine Zeit erfasst."
            >
              {filtered && (
                <Button onClick={resetFilters}>Filter zurücksetzen</Button>
              )}
            </Empty>
          ) : (
            <>
              <ReportTotal seconds={data.seconds} />
              <Section>
                <SectionHeader title="Verlauf" />
                <BarChart
                  key={`${settled.params.from.getTime()}-${settled.params.to.getTime()}-${bucket}`}
                  series={data.series}
                  tick={ticks[bucket]}
                  tooltip={tooltips[bucket]}
                  highlight={highlight >= 0 ? highlight : undefined}
                />
              </Section>
              <ReportBreakdown
                summary={data}
                showClient={showClient}
                onProject={openEntries}
                onClient={selectClient}
              />
            </>
          )}
        </div>
      )}
    </div>
  )
}
