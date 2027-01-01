import { createFileRoute, redirect } from '@tanstack/react-router'
import queryClient from '@/api/queryClient'
import AdminRoot from '@/components/admin/AdminRoot'
import APPS from '@/constants/APPS'
import accessQuery from '@/methods/admin/queries/accessQuery'
import getSession from '@/methods/auth/getSession'

// Everything under /admin needs a session, except the sign-in page.
export const Route = createFileRoute('/admin')({
  beforeLoad: async ({ location }) => {
    if (location.pathname === '/admin/login') {
      return
    }

    if (!(await getSession())) {
      throw redirect({
        to: '/admin/login',
        search: { redirect: location.href }
      })
    }

    const access = await queryClient.fetchQuery(accessQuery())
    const app = APPS.items.find(
      (item) =>
        location.pathname === item.to ||
        location.pathname.startsWith(`${item.to}/`)
    )
    if (app && !access.apps.includes(app.id)) {
      throw redirect({ to: '/admin' })
    }
  },
  component: AdminRoot
})
