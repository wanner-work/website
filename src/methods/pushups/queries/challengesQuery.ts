import orpc from '@/api/orpc'

// Options for `pushups.challenge.list`: the latest challenge of everyone,
// refreshed in the background every minute.
export default function challengesQuery() {
  return orpc.pushups.challenge.list.queryOptions({
    staleTime: 15_000,
    refetchInterval: 60_000
  })
}
