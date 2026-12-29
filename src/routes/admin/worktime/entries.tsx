import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import EntriesPage from '@/components/worktime/entries/EntriesPage'
import prefetchEntriesPage from '@/methods/worktime/queries/prefetchEntriesPage'

export const Route = createFileRoute('/admin/worktime/entries')({
  validateSearch: z.object({
    period: z.enum(['week', 'month', 'year', 'all', 'custom']).optional(),
    offset: z.number().int().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
    projectId: z.string().optional(),
    clientId: z.string().optional(),
    userId: z.string().optional(),
    search: z.string().optional()
  }),
  loaderDeps: ({ search }) => ({
    period: search.period,
    offset: search.offset,
    from: search.from,
    to: search.to,
    projectId: search.projectId,
    clientId: search.clientId,
    userId: search.userId,
    search: search.search
  }),
  loader: ({ deps }) => prefetchEntriesPage(deps),
  component: EntriesPage
})
