import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import orpc from '@/api/orpc'
import Empty from '@/components/admin/ui/Empty'
import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import Select from '@/components/admin/ui/Select'
import RingChart from '@/components/worktime/charts/RingChart'
import RANGES from '@/constants/worktime/RANGES'
import useSessionUser from '@/hooks/auth/useSessionUser'
import cn from '@/methods/ui/cn'
import getRange from '@/methods/worktime/time/getRange'
import type RangeKind from '@/types/worktime/RangeKind'

interface Props {
  className?: string
}

// "Category Breakdown": the share of every project in your time in the period.
export default function DistributionSection({ className }: Props) {
  const [kind, setKind] = useState<RangeKind>('month')
  const range = getRange(kind)
  const user = useSessionUser()
  const summary = useQuery(
    orpc.worktime.reports.summary.queryOptions({
      input: {
        from: range.from,
        to: range.to,
        bucket: 'month',
        userIds: user ? [user.id] : undefined
      },
      enabled: Boolean(user),
      placeholderData: (previous) => previous
    })
  )

  return (
    <Section className={cn('flex flex-col', className)}>
      <SectionHeader title="Verteilung">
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
      </SectionHeader>
      <div className="flex flex-1 flex-col justify-center">
        {summary.data && summary.data.seconds === 0 ? (
          <Empty title="In diesem Zeitraum ist noch keine Zeit erfasst." />
        ) : (
          <RingChart
            label="Total"
            seconds={summary.data?.seconds ?? 0}
            items={summary.data?.projects ?? []}
          />
        )}
      </div>
    </Section>
  )
}
