import { useQuery } from '@tanstack/react-query'
import orpc from '@/api/orpc'

// The users of the admin. `several` tells whether entries need to show whose
// they are; with a single account that would only repeat the same name.
export default function useUsers() {
  const users = useQuery(orpc.users.list.queryOptions({ staleTime: 300_000 }))

  return { users: users.data ?? [], several: (users.data?.length ?? 0) > 1 }
}
