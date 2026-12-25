import { useQuery } from '@tanstack/react-query'
import authClient from '@/api/authClient'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'

// The signed-in person, from the session the admin route has cached already,
// so it is there on the first render.
export default function useSessionUser() {
  const session = useQuery({
    queryKey: AUTH_QUERIES.session,
    queryFn: async () => (await authClient.getSession()).data ?? null,
    staleTime: 60_000
  })

  return session.data?.user
}
