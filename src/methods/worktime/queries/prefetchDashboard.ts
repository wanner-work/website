import queryClient from '@/api/queryClient'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'
import getPeriodRange from '@/methods/admin/period/getPeriodRange'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import entriesQuery from './entriesQuery'
import getDashboardInput from './getDashboardInput'
import periodSummaryQuery from './periodSummaryQuery'
import summaryQuery from './summaryQuery'
import timerQuery from './timerQuery'
import usersQuery from './usersQuery'

interface CachedSession {
  user: { id: string }
}

// Warms the dashboard queries when the worktime tab is hovered or the route
// is about to open. Never awaited by a route loader.
export default function prefetchDashboard() {
  if (typeof window === 'undefined') {
    return
  }

  const session = queryClient.getQueryData<CachedSession | null>(
    AUTH_QUERIES.session
  )
  const userIds = session ? [session.user.id] : undefined
  const now = Date.now()

  void queryClient.prefetchQuery(timerQuery())
  void queryClient.prefetchQuery(projectsQuery({}, { background: true }))
  void queryClient.prefetchQuery(usersQuery({ background: true }))

  if (!userIds) {
    return
  }

  for (const view of ['week', 'month', 'year'] as const) {
    void queryClient.prefetchQuery(
      summaryQuery(getDashboardInput(view, 0, userIds, now), {
        background: true
      })
    )
  }
  void queryClient.prefetchQuery(
    periodSummaryQuery(queryClient, {
      view: 'week',
      offset: 0,
      range: getPeriodRange({ view: 'week', anchor: now, offset: 0 }),
      userIds,
      background: true
    })
  )
  void queryClient.prefetchQuery(
    entriesQuery({ limit: 6, userIds }, { background: true })
  )
}
