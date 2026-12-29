import orpc from '@/api/orpc'
import type QueryOptions from '@/types/worktime/QueryOptions'

// Options for `worktime.timer.current`: the running timer, polled every 30
// seconds in the background so neither the poll nor its first load moves the
// loading bar.
export default function timerQuery(options: QueryOptions = {}) {
  return orpc.worktime.timer.current.queryOptions({
    staleTime: options.staleTime ?? 10_000,
    refetchInterval: options.refetchInterval ?? 30_000,
    meta: { background: options.background ?? true }
  })
}
