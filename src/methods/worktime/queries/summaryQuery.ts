import { keepPreviousData } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import type SummaryInput from '@/interfaces/worktime/SummaryInput'
import cleanInput from '@/methods/admin/queries/cleanInput'
import type QueryOptions from '@/types/admin/QueryOptions'

// Options for `worktime.reports.summary`: totals, shares and the time series
// of a period. Keeps the previous summary while another period loads.
export default function summaryQuery(
  input: SummaryInput,
  options: QueryOptions = {}
) {
  return orpc.worktime.reports.summary.queryOptions({
    input: cleanInput(input),
    staleTime: options.staleTime ?? 30_000,
    placeholderData: keepPreviousData,
    ...(options.refetchInterval !== undefined
      ? { refetchInterval: options.refetchInterval }
      : {}),
    ...(options.background ? { meta: { background: true } } : {})
  })
}
