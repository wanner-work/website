import type { QueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'

// Refreshes every worktime query an entry write affects: entries, reports,
// the timer and the project counts shown on the projects page.
export default async function invalidateEntryQueries(queryClient: QueryClient) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: orpc.worktime.entries.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.worktime.reports.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.worktime.timer.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.worktime.projects.key() })
  ])
}
