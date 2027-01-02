import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import ClientsPage from '@/components/clients/ClientsPage'
import prefetchClients from '@/methods/clients/queries/prefetchClients'

export const Route = createFileRoute('/admin/clients/')({
  validateSearch: z.object({
    archived: z.boolean().optional()
  }),
  loader: () => prefetchClients(),
  component: ClientsPage
})
