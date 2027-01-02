import queryClient from '@/api/queryClient'
import clientsQuery from './clientsQuery'
import projectsQuery from './projectsQuery'

// Warms the clients page, with and without the archive, on hover or before
// navigation. Background only.
export default function prefetchClients() {
  if (typeof window === 'undefined') {
    return
  }

  for (const includeArchived of [false, true]) {
    void queryClient.prefetchQuery(
      clientsQuery({ includeArchived }, { background: true })
    )
    void queryClient.prefetchQuery(
      projectsQuery({ includeArchived }, { background: true })
    )
  }
}
