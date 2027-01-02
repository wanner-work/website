import queryClient from '@/api/queryClient'
import clientsQuery from '@/methods/clients/queries/clientsQuery'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import billsQuery from './billsQuery'
import invoiceSettingsQuery from './invoiceSettingsQuery'

// Warms the queries every page of Invoices uses. Never awaited by a route
// loader.
export default function prefetchInvoices() {
  if (typeof window === 'undefined') {
    return
  }

  void queryClient.prefetchQuery(billsQuery())
  void queryClient.prefetchQuery(clientsQuery({ includeArchived: true }))
  void queryClient.prefetchQuery(projectsQuery({ includeArchived: true }))
  void queryClient.prefetchQuery(invoiceSettingsQuery())
}
