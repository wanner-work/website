import { useQuery } from '@tanstack/react-query'
import { useRouterState } from '@tanstack/react-router'
import APPS from '@/constants/APPS'
import accessQuery from '@/methods/admin/queries/accessQuery'

export default function useApps() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname
  })
  const access = useQuery({
    ...accessQuery(),
    enabled: pathname !== '/admin/login'
  })
  return {
    ...access,
    apps: APPS.items.filter((app) => access.data?.apps.includes(app.id))
  }
}
