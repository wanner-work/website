import orpc from '@/api/orpc'
import type QueryOptions from '@/types/worktime/QueryOptions'

// Options for `worktime.settings.get`: rounding rule and report sender.
export default function settingsQuery(options: QueryOptions = {}) {
  return orpc.worktime.settings.get.queryOptions({
    staleTime: options.staleTime ?? 300_000,
    ...(options.background ? { meta: { background: true } } : {})
  })
}
