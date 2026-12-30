import orpc from '@/api/orpc'

// Options for `pushups.challenge.get` of the signed-in person. Refreshed in
// the background every minute, so the day turns over at midnight.
export default function challengeQuery() {
  return orpc.pushups.challenge.get.queryOptions({
    input: {},
    staleTime: 15_000,
    refetchInterval: 60_000
  })
}
