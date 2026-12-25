import { useMutation, useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { FileDown } from 'lucide-react'
import client from '@/api/client'
import orpc from '@/api/orpc'
import Button from '@/components/admin/ui/Button'
import Empty from '@/components/admin/ui/Empty'
import PageHeader from '@/components/admin/ui/PageHeader'
import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import BarChart from '@/components/worktime/charts/BarChart'
import useErrorToast from '@/hooks/admin/useErrorToast'
import useToast from '@/hooks/admin/useToast'
import formatDuration from '@/methods/worktime/format/formatDuration'
import formatHours from '@/methods/worktime/format/formatHours'
import getReportRange from '@/methods/worktime/time/getReportRange'
import ReportBreakdown from './ReportBreakdown'
import ReportFilters from './ReportFilters'
import ReportStat from './ReportStat'

const route = getRouteApi('/admin/worktime/reports')

const ticks = { hour: 'HH', day: 'd', month: 'MMM' }
const tooltips = {
  hour: "HH:00 'Uhr'",
  day: 'EEEE, d. MMMM',
  month: 'MMMM yyyy'
}

export default function ReportsPage() {
  const search = route.useSearch()
  const range = getReportRange({
    kind: search.kind ?? 'month',
    offset: search.offset ?? 0,
    from: search.from,
    to: search.to
  })
  const filter = {
    from: range.from,
    to: range.to,
    clientIds: search.clientId ? [search.clientId] : undefined,
    projectIds: search.projectIds?.length ? search.projectIds : undefined,
    userIds: search.userId ? [search.userId] : undefined
  }
  const summary = useQuery(
    orpc.worktime.reports.summary.queryOptions({
      input: { ...filter, bucket: range.bucket },
      placeholderData: (previous) => previous
    })
  )
  const { notify } = useToast()
  const onError = useErrorToast()
  const pdf = useMutation({
    mutationFn: () =>
      client.worktime.reports.pdf({
        from: range.from,
        to: range.to,
        clientId: search.clientId,
        projectIds: filter.projectIds,
        userIds: filter.userIds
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
  const data = summary.data

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Auswertung">
        <Button
          variant="primary"
          sound=""
          disabled={pdf.isPending}
          onClick={() => pdf.mutate()}
          title={
            search.clientId
              ? undefined
              : 'Tipp: Wähle einen Kunden, dann steht seine Adresse auf dem Rapport.'
          }
        >
          <FileDown /> {pdf.isPending ? 'Wird erstellt…' : 'PDF-Rapport'}
        </Button>
      </PageHeader>

      <ReportFilters range={range} />

      <div className="grid grid-cols-2 gap-x-10 gap-y-8 border-t border-line pt-6 xl:grid-cols-4">
        <ReportStat
          label="Total"
          value={`${formatDuration(data?.seconds ?? 0)} h`}
          hint={`${formatHours(data?.seconds ?? 0)} Stunden dezimal`}
        />
        <ReportStat label="Einträge" value={String(data?.entryCount ?? 0)} />
        <ReportStat label="Arbeitstage" value={String(data?.activeDays ?? 0)} />
        <ReportStat
          label="Ø pro Arbeitstag"
          value={`${formatDuration((data?.seconds ?? 0) / Math.max(1, data?.activeDays ?? 0))} h`}
        />
      </div>

      {data && data.seconds === 0 ? (
        <Empty title="Für diese Auswahl ist keine Zeit erfasst." />
      ) : (
        <>
          <Section>
            <SectionHeader title="Verlauf" />
            {data && (
              <BarChart
                key={`${range.from.getTime()}-${range.bucket}`}
                series={data.series}
                tick={ticks[range.bucket]}
                tooltip={tooltips[range.bucket]}
              />
            )}
          </Section>
          {data && <ReportBreakdown summary={data} />}
        </>
      )}
    </div>
  )
}
