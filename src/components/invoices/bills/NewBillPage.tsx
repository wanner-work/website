import { useQuery } from '@tanstack/react-query'
import clientsQuery from '@/methods/clients/queries/clientsQuery'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import invoiceSettingsQuery from '@/methods/invoices/queries/invoiceSettingsQuery'
import BillForm from './BillForm'
import BillSkeleton from './BillSkeleton'

export default function NewBillPage() {
  const settings = useQuery(invoiceSettingsQuery())
  const clients = useQuery(clientsQuery({ includeArchived: true }))
  const projects = useQuery(projectsQuery({ includeArchived: true }))

  return settings.data && clients.data && projects.data ? (
    <BillForm
      settings={settings.data}
      clients={clients.data}
      projects={projects.data}
    />
  ) : (
    <BillSkeleton />
  )
}
