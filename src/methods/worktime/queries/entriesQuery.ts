import { keepPreviousData } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import type EntriesInput from '@/interfaces/worktime/EntriesInput'
import cleanInput from '@/methods/admin/queries/cleanInput'
import type QueryOptions from '@/types/admin/QueryOptions'

// Options for `worktime.entries.list`: entries of a period, or a search
// across all entries. Keeps the previous list while the next one loads.
export default function entriesQuery(
  input: EntriesInput,
  options: QueryOptions = {}
) {
  return orpc.worktime.entries.list.queryOptions({
    input: cleanInput(input),
    staleTime: options.staleTime ?? 15_000,
    placeholderData: keepPreviousData,
    ...(options.refetchInterval !== undefined
      ? { refetchInterval: options.refetchInterval }
      : {}),
    ...(options.background ? { meta: { background: true } } : {})
  })
}
