import orpc from '@/api/orpc'

export default function reactionsQuery() {
  return orpc.pushups.reactions.list.queryOptions({
    staleTime: 15_000,
    refetchInterval: 30_000
  })
}
