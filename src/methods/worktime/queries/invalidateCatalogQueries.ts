import type { QueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'

// Refreshes every worktime query a catalog write affects: clients, projects,
// and the entries and reports that embed their names and colours.
export default async function invalidateCatalogQueries(
  queryClient: QueryClient
) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: orpc.worktime.clients.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.worktime.projects.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.worktime.entries.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.worktime.reports.key() })
  ])
}
