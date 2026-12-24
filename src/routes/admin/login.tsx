import { createFileRoute, redirect } from '@tanstack/react-router'
import * as z from 'zod'
import LoginPage from '@/components/admin/auth/LoginPage'
import getSession from '@/methods/auth/getSession'

export const Route = createFileRoute('/admin/login')({
  validateSearch: z.object({ redirect: z.string().optional() }),
  beforeLoad: async ({ search }) => {
    if (await getSession()) {
      throw redirect({ href: search.redirect ?? '/admin' })
    }
  },
  component: LoginPage
})
