import { createFileRoute } from '@tanstack/react-router'
import NewBillPage from '@/components/invoices/bills/NewBillPage'

export const Route = createFileRoute('/admin/invoices/new')({
  component: NewBillPage
})
