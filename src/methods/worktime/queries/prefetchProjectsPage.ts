import queryClient from '@/api/queryClient'
import clientsQuery from './clientsQuery'
import getProjectTotalsInput from './getProjectTotalsInput'
import projectsQuery from './projectsQuery'
import summaryQuery from './summaryQuery'

// Warms the projects page queries (active and archived catalog, totals) on
// hover or before navigation. Background only.
export default function prefetchProjectsPage() {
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

  void queryClient.prefetchQuery(
    summaryQuery(getProjectTotalsInput(), {
      background: true,
      staleTime: 60_000
    })
  )
}
