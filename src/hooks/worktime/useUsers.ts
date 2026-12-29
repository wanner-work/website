import { useQuery } from '@tanstack/react-query'
import usersQuery from '@/methods/worktime/queries/usersQuery'

// The users of the admin. `several` tells whether entries need to show whose
// they are; with a single account that would only repeat the same name.
export default function useUsers() {
  const users = useQuery(usersQuery())

  return { users: users.data ?? [], several: (users.data?.length ?? 0) > 1 }
}
