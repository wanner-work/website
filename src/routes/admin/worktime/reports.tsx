import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import ReportsPage from '@/components/worktime/reports/ReportsPage'

export const Route = createFileRoute('/admin/worktime/reports')({
  validateSearch: z.object({
    kind: z.enum(['day', 'week', 'month', 'year', 'custom']).optional(),
    offset: z.number().int().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
    clientId: z.string().optional(),
    projectIds: z.array(z.string()).optional(),
    userId: z.string().optional()
  }),
  component: ReportsPage
})
