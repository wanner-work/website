import orpc from '@/api/orpc'
import type ClientsInput from '@/interfaces/clients/ClientsInput'
import cleanInput from '@/methods/admin/queries/cleanInput'
import type QueryOptions from '@/types/admin/QueryOptions'

// Options for `clients.list`: the client catalog. Clients are managed in
// another tab while a form is open here, so coming back always refreshes.
export default function clientsQuery(
  input: ClientsInput = {},
  options: QueryOptions = {}
) {
  return orpc.clients.list.queryOptions({
    input: cleanInput(input),
    staleTime: options.staleTime ?? 300_000,
    refetchOnWindowFocus: 'always',
    ...(options.background ? { meta: { background: true } } : {})
  })
}
