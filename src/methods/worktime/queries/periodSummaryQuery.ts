import { keepPreviousData, type QueryClient } from '@tanstack/react-query'
import type PeriodRange from '@/interfaces/admin/PeriodRange'
import type SummaryInput from '@/interfaces/worktime/SummaryInput'
import type RangeKind from '@/types/admin/RangeKind'
import getRange from '../time/getRange'
import summaryQuery from './summaryQuery'

interface Options {
  view: RangeKind
  offset: number
  range: PeriodRange
  userIds?: string[]
  running?: boolean
  background?: boolean
}

// The summary of a period together with the same elapsed part of the period
// before it, in one query so the figure, the change and the chart always
// come from the same snapshot. The summary itself stays cached under its own
// key, so reports and other prefetches share it. The `reports` prefix makes
// the worktime invalidations refresh this query too.
export default function periodSummaryQuery(
  queryClient: QueryClient,
  options: Options
) {
  const { view, offset, range, userIds, running, background } = options
  // The range starts at the first instant of the period, so one step back
  // from the anchor is always the period before it, whatever the offset is.
  const previous = getRange(view, range.from, -1)
  const refetchInterval: number | false = running ? 60_000 : false
  const currentInput: SummaryInput = {
    from: range.from,
    to: range.to,
    bucket: range.bucket,
    userIds
  }

  return {
    queryKey: [
      ['worktime', 'reports', 'periodSummary'],
      {
        input: {
          from: range.from.toISOString(),
          to: range.to.toISOString(),
          bucket: range.bucket,
          view,
          offset,
          userIds: userIds ?? []
        }
      }
    ],
    queryFn: async () => {
      const elapsed = Math.max(
        0,
        Math.min(Date.now(), range.to.getTime()) - range.from.getTime()
      )
      const previousTo = new Date(previous.from.getTime() + elapsed)
      const quiet = background ? { background: true } : {}
      const [summary, before] = await Promise.all([
        queryClient.fetchQuery(summaryQuery(currentInput, quiet)),
        elapsed > 0
          ? queryClient.fetchQuery(
              summaryQuery(
                {
                  from: previous.from,
                  to: previousTo,
                  bucket: previous.bucket,
                  userIds
                },
                { ...quiet, staleTime: 5 * 60_000 }
              )
            )
          : Promise.resolve(null)
      ])

      return { summary, previousSeconds: before?.seconds ?? 0 }
    },
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    refetchInterval,
    meta: background ? { background: true } : undefined,
    enabled: Boolean(userIds)
  }
}
