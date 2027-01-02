import type { QueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'

// Refreshes everything a change of a client or project affects: the catalog
// itself, and Worktime and Invoices, which show names, colours and addresses.
export default async function invalidateCatalogQueries(
  queryClient: QueryClient
) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: orpc.clients.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.worktime.key() }),
    queryClient.invalidateQueries({ queryKey: orpc.invoices.key() })
  ])
}
