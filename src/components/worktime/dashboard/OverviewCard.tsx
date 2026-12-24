import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import orpc from '@/api/orpc'
import BarChart from '@/components/worktime/charts/BarChart'
import Card from '@/components/worktime/ui/Card'
import CardHeader from '@/components/worktime/ui/CardHeader'
import Segmented from '@/components/worktime/ui/Segmented'
import RANGES from '@/constants/worktime/RANGES'
import useNow from '@/hooks/worktime/useNow'
import formatDuration from '@/methods/worktime/format/formatDuration'
import getRange from '@/methods/worktime/time/getRange'
import type RangeKind from '@/types/worktime/RangeKind'

interface Props {
  className?: string
}

const tooltips = {
  day: "HH:00 'Uhr'",
  week: 'EEEE, d. MMMM',
  month: 'EEEE, d. MMMM',
  year: 'MMMM yyyy'
}

// "Portfolio Overview": hours per hour, day or month of the current period.
export default function OverviewCard({ className }: Props) {
  const [kind, setKind] = useState<RangeKind>('week')
  const now = useNow(false)
  const range = getRange(kind, now)
  const summary = useQuery(
    orpc.reports.summary.queryOptions({
      input: { from: range.from, to: range.to, bucket: range.bucket },
      placeholderData: (previous) => previous
    })
  )
  const highlight = summary.data?.series.findIndex(
    (point, index, series) =>
      point.start.getTime() <= now &&
      (series[index + 1]?.start.getTime() ?? range.to.getTime()) > now
  )

  return (
    <Card className={className}>
      <CardHeader title="Übersicht">
        <Segmented
          label="Zeitraum"
          value={kind}
          onChange={setKind}
          options={Object.entries(RANGES).map(([value, range]) => ({
            value: value as RangeKind,
            label: range.label
          }))}
        />
        <Link
          to="/admin/worktime/reports"
          search={{ kind }}
          aria-label="Zur Auswertung"
          data-ruido="tap"
          className="inline-flex size-8 items-center justify-center border border-line transition-colors duration-200 hover:border-foreground [&_svg]:size-3.5"
        >
          <ArrowUpRight />
        </Link>
      </CardHeader>
      <div className="mb-6 text-center">
        <p className="text-sm text-muted">{RANGES[kind].current}</p>
        <p className="text-figure font-medium tabular-nums">
          {formatDuration(summary.data?.seconds ?? 0)}
          <span className="ml-1 text-xl text-muted">h</span>
        </p>
      </div>
      {summary.data && (
        <BarChart
          key={kind}
          series={summary.data.series}
          tick={RANGES[kind].tick}
          tooltip={tooltips[kind]}
          highlight={highlight}
        />
      )}
    </Card>
  )
}
