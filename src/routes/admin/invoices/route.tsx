import { createFileRoute } from '@tanstack/react-router'
import Shell from '@/components/invoices/layout/Shell'
import prefetchInvoices from '@/methods/invoices/queries/prefetchInvoices'

export const Route = createFileRoute('/admin/invoices')({
  loader: () => prefetchInvoices(),
  component: Shell
})
