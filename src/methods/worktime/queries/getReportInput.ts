import type PeriodBounds from '@/interfaces/admin/PeriodBounds'
import type ReportSearch from '@/interfaces/worktime/ReportSearch'
import type SummaryInput from '@/interfaces/worktime/SummaryInput'
import getReportRange from '../time/getReportRange'

// The summary input of the report page for its URL search params. The all
// view uses the bounds of the current filters.
export default function getReportInput(
  search: ReportSearch,
  bounds?: PeriodBounds | null
): SummaryInput {
  const range = getReportRange({
    kind: search.period ?? 'month',
    offset: search.offset ?? 0,
    from: search.from,
    to: search.to,
    bounds
  })

  return {
    from: range.from,
    to: range.to,
    bucket: range.bucket,
    clientIds: search.clientId ? [search.clientId] : undefined,
    projectIds: search.projectId ? [search.projectId] : undefined,
    userIds: search.userId ? [search.userId] : undefined
  }
}
