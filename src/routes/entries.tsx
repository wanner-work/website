import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import EntriesPage from '@/components/entries/EntriesPage'

export const Route = createFileRoute('/entries')({
  validateSearch: z.object({
    search: z.string().optional(),
    kind: z.enum(['week', 'month']).optional(),
    offset: z.number().int().optional(),
    projectId: z.string().optional()
  }),
  component: EntriesPage
})
