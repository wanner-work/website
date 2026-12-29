import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import ReportsPage from '@/components/worktime/reports/ReportsPage'
import prefetchReportsPage from '@/methods/worktime/queries/prefetchReportsPage'

export const Route = createFileRoute('/admin/worktime/reports')({
  validateSearch: z.object({
    period: z.enum(['week', 'month', 'year', 'all', 'custom']).optional(),
    offset: z.number().int().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
    clientId: z.string().optional(),
    projectId: z.string().optional(),
    userId: z.string().optional()
  }),
  loaderDeps: ({ search }) => ({
    period: search.period,
    offset: search.offset,
    from: search.from,
    to: search.to,
    clientId: search.clientId,
    projectId: search.projectId,
    userId: search.userId
  }),
  loader: ({ deps }) => prefetchReportsPage(deps),
  component: ReportsPage
})
