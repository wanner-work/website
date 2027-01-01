import { Navigate, Outlet, useRouterState } from '@tanstack/react-router'
import APPS from '@/constants/APPS'
import useApps from '@/hooks/admin/useApps'

export default function AppOutlet() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname
  })
  const access = useApps()
  const app = APPS.items.find(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`)
  )

  if (app && access.data && !access.data.apps.includes(app.id)) {
    return <Navigate to="/admin" />
  }

  return <Outlet />
}
