import { createFileRoute } from '@tanstack/react-router'
import * as z from 'zod'
import BillsPage from '@/components/invoices/bills/BillsPage'

export const Route = createFileRoute('/admin/invoices/')({
  validateSearch: z.object({
    status: z.enum(['draft', 'open', 'paid']).optional()
  }),
  component: BillsPage
})
