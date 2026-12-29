import orpc from '@/api/orpc'
import type ClientsInput from '@/interfaces/worktime/ClientsInput'
import type QueryOptions from '@/types/worktime/QueryOptions'
import cleanInput from './cleanInput'

// Options for `worktime.clients.list`: the client catalog.
export default function clientsQuery(
  input: ClientsInput = {},
  options: QueryOptions = {}
) {
  return orpc.worktime.clients.list.queryOptions({
    input: cleanInput(input),
    staleTime: options.staleTime ?? 300_000,
    ...(options.background ? { meta: { background: true } } : {})
  })
}
