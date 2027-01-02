import { keepPreviousData } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import type BoundsInput from '@/interfaces/worktime/BoundsInput'
import cleanInput from '@/methods/admin/queries/cleanInput'
import type QueryOptions from '@/types/admin/QueryOptions'

// Options for `worktime.entries.bounds`: the earliest and latest matching
// entry, or null when nothing matches. Keeps the previous bounds while the
// next filters load.
export default function boundsQuery(
  input: BoundsInput,
  options: QueryOptions = {}
) {
  return orpc.worktime.entries.bounds.queryOptions({
    input: cleanInput(input),
    staleTime: options.staleTime ?? 30_000,
    placeholderData: keepPreviousData,
    ...(options.background ? { meta: { background: true } } : {})
  })
}
