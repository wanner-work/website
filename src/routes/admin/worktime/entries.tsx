import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import EntriesPage from '@/components/worktime/entries/EntriesPage'

export const Route = createFileRoute('/admin/worktime/entries')({
  validateSearch: z.object({
    search: z.string().optional(),
    kind: z.enum(['week', 'month']).optional(),
    offset: z.number().int().optional(),
    projectId: z.string().optional(),
    userId: z.string().optional()
  }),
  component: EntriesPage
})
