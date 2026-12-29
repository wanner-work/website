import orpc from '@/api/orpc'
import type OverlapsInput from '@/interfaces/worktime/OverlapsInput'
import type QueryOptions from '@/types/worktime/QueryOptions'
import cleanInput from './cleanInput'

// Options for `worktime.entries.overlaps`: entries that overlap a period,
// checked while filling in the entry form.
export default function overlapsQuery(
  input: OverlapsInput,
  options: QueryOptions = {}
) {
  return orpc.worktime.entries.overlaps.queryOptions({
    input: cleanInput(input),
    staleTime: options.staleTime ?? 0,
    ...(options.background ? { meta: { background: true } } : {})
  })
}
