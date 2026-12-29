import type PeriodBounds from '@/interfaces/admin/PeriodBounds'
import type EntriesInput from '@/interfaces/worktime/EntriesInput'
import type EntriesSearch from '@/interfaces/worktime/EntriesSearch'
import getPeriodRange from '@/methods/admin/period/getPeriodRange'

// The entries input of the entries page for its URL search params: the
// selected period (week, month, year, all or custom range). Search and
// filters apply within that period; the all range comes from the bounds of
// the filters.
export default function getEntriesInput(
  search: EntriesSearch,
  bounds?: PeriodBounds | null
): EntriesInput {
  const range = getPeriodRange({
    view: search.period ?? 'week',
    anchor: Date.now(),
    offset: search.offset ?? 0,
    from: search.from,
    to: search.to,
    bounds
  })

  return {
    from: range.from,
    to: range.to,
    clientIds: search.clientId ? [search.clientId] : undefined,
    projectIds: search.projectId ? [search.projectId] : undefined,
    userIds: search.userId ? [search.userId] : undefined,
    search: search.search?.trim() || undefined
  }
}
