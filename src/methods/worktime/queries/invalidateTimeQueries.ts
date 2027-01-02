import type { QueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'

// Refreshes the worktime data a timer write affects: entries, reports and
// whether projects can be deleted. The timer itself is updated optimistically by the hook.
export default async function invalidateTimeQueries(queryClient: QueryClient) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: orpc.worktime.entries.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.worktime.reports.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.clients.key() })
  ])
}
