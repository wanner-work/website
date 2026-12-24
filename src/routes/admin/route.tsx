import { createFileRoute, redirect } from '@tanstack/react-router'
import AdminLayout from '@/components/admin/AdminLayout'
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
  },
  component: AdminLayout
})
