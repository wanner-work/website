import queryClient from '@/api/queryClient'
import challengeQuery from './challengeQuery'
import challengesQuery from './challengesQuery'

// Warms the queries of the Push-ups page before it opens. Never awaited by
// a route loader.
export default function prefetchPushups() {
  if (typeof window === 'undefined') {
    return
  }

  void queryClient.prefetchQuery(challengeQuery())
  void queryClient.prefetchQuery(challengesQuery())
}
