import orpc from '@/api/orpc'
import type QueryOptions from '@/types/worktime/QueryOptions'

// Options for `users.list`: the accounts of the admin.
export default function usersQuery(options: QueryOptions = {}) {
  return orpc.users.list.queryOptions({
    staleTime: options.staleTime ?? 300_000,
    ...(options.background ? { meta: { background: true } } : {})
  })
}
