import { createFileRoute } from '@tanstack/react-router'
import BillPage from '@/components/invoices/bills/BillPage'

export const Route = createFileRoute('/admin/invoices/$id')({
  component: BillPage
})
