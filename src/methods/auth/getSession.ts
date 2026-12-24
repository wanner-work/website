import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'

// The current session, cached for a minute so navigating in the admin does
// not ask the server every time.
export default function getSession() {
  return queryClient.ensureQueryData({
    queryKey: AUTH_QUERIES.session,
    queryFn: async () => (await authClient.getSession()).data ?? null,
    staleTime: 60_000
  })
}
