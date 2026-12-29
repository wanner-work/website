import { useQuery, useQueryClient } from '@tanstack/react-query'
import useSettled from '@/hooks/admin/useSettled'
import type PeriodRange from '@/interfaces/admin/PeriodRange'
import periodSummaryQuery from '@/methods/worktime/queries/periodSummaryQuery'
import type RangeKind from '@/types/admin/RangeKind'

interface Options {
  view: RangeKind
  offset: number
  range: PeriodRange
  userIds?: string[]
  running?: boolean
}

// The period summary of the dashboard as one settled snapshot: when the
// period changes, the old snapshot stays (marked stale) until every part of
// the new one has loaded.
export default function usePeriodSummary({
  view,
  offset,
  range,
  userIds,
  running
}: Options) {
  const queryClient = useQueryClient()
  const query = useQuery(
    periodSummaryQuery(queryClient, { view, offset, range, userIds, running })
  )
  const settled = useSettled(query, {
    view,
    offset,
    range,
    userId: userIds?.[0] ?? ''
  })

  return { settled }
}
