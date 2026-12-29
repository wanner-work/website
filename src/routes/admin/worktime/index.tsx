import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import Dashboard from '@/components/worktime/dashboard/Dashboard'
import prefetchDashboard from '@/methods/worktime/queries/prefetchDashboard'

export const Route = createFileRoute('/admin/worktime/')({
  validateSearch: z.object({
    period: z.enum(['week', 'month', 'year']).optional(),
    offset: z.number().int().optional()
  }),
  loader: () => prefetchDashboard(),
  component: Dashboard
})
