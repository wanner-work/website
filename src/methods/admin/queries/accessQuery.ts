import orpc from '@/api/orpc'

export default function accessQuery() {
  return orpc.users.access.queryOptions({
    staleTime: 0,
    refetchInterval: 30_000,
    meta: { background: true }
  })
}
