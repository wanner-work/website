import queryClient from '@/api/queryClient'
import type ReportSearch from '@/interfaces/worktime/ReportSearch'
import clientsQuery from '@/methods/clients/queries/clientsQuery'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import boundsQuery from './boundsQuery'
import getBoundsInput from './getBoundsInput'
import getReportInput from './getReportInput'
import summaryQuery from './summaryQuery'
import usersQuery from './usersQuery'

// Warms the report queries for its search params on hover or before
// navigation. Background only: navigation is never blocked.
export default function prefetchReportsPage(search: ReportSearch) {
  if (typeof window === 'undefined') {
    return
  }

  const boundsOptions = boundsQuery(getBoundsInput(search), {
    background: true
  })
  const warmBounds = queryClient.prefetchQuery(boundsOptions)

  if (search.period === 'all') {
    void warmBounds.then(() => {
      const bounds = queryClient.getQueryData(boundsOptions.queryKey)

      if (bounds !== undefined) {
        void queryClient.prefetchQuery(
          summaryQuery(getReportInput(search, bounds), { background: true })
        )
      }
    })
  } else {
    void queryClient.prefetchQuery(
      summaryQuery(getReportInput(search), { background: true })
    )
  }

  void queryClient.prefetchQuery(
    clientsQuery({ includeArchived: true }, { background: true })
  )
  void queryClient.prefetchQuery(
    projectsQuery(
      { includeArchived: true, clientId: search.clientId },
      { background: true }
    )
  )
  void queryClient.prefetchQuery(usersQuery({ background: true }))
}
