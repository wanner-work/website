import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import orpc from '@/api/orpc'
import RingChart from '@/components/charts/RingChart'
import Card from '@/components/ui/Card'
import CardHeader from '@/components/ui/CardHeader'
import Empty from '@/components/ui/Empty'
import Select from '@/components/ui/Select'
import RANGES from '@/constants/RANGES'
import getRange from '@/methods/time/getRange'
import type RangeKind from '@/types/RangeKind'

interface Props {
  className?: string
}

// "Category Breakdown": the share of every project in the period.
export default function DistributionCard({ className }: Props) {
  const [kind, setKind] = useState<RangeKind>('month')
  const range = getRange(kind)
  const summary = useQuery(
    orpc.reports.summary.queryOptions({
      input: { from: range.from, to: range.to, bucket: 'month' },
      placeholderData: (previous) => previous
    })
  )

  return (
    <Card className={className}>
      <CardHeader title="Verteilung">
        <Select
          size="sm"
          value={kind}
          onChange={(event) => setKind(event.target.value as RangeKind)}
          aria-label="Zeitraum"
        >
          {Object.entries(RANGES).map(([value, range]) => (
            <option key={value} value={value}>
              {range.current}
            </option>
          ))}
        </Select>
      </CardHeader>
      {summary.data && summary.data.seconds === 0 ? (
        <Empty title="In diesem Zeitraum ist noch keine Zeit erfasst." />
      ) : (
        <RingChart
          label="Total"
          seconds={summary.data?.seconds ?? 0}
          items={summary.data?.projects ?? []}
        />
      )}
    </Card>
  )
}
