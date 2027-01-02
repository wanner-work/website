import queryClient from '@/api/queryClient'
import type EntriesSearch from '@/interfaces/worktime/EntriesSearch'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import boundsQuery from './boundsQuery'
import entriesQuery from './entriesQuery'
import getBoundsInput from './getBoundsInput'
import getEntriesInput from './getEntriesInput'
import usersQuery from './usersQuery'

// Warms the entries page queries for its search params on hover or before
// navigation. Background only: navigation is never blocked.
export default function prefetchEntriesPage(search: EntriesSearch) {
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
          entriesQuery(getEntriesInput(search, bounds), { background: true })
        )
      }
    })
  } else {
    void queryClient.prefetchQuery(
      entriesQuery(getEntriesInput(search), { background: true })
    )
  }

  void queryClient.prefetchQuery(
    projectsQuery({ includeArchived: true }, { background: true })
  )
  void queryClient.prefetchQuery(projectsQuery({}, { background: true }))
  void queryClient.prefetchQuery(usersQuery({ background: true }))
}
