import { useQuery } from '@tanstack/react-query'
import { getRouteApi, useNavigate } from '@tanstack/react-router'
import Button from '@/components/admin/ui/Button'
import Empty from '@/components/admin/ui/Empty'
import clientsQuery from '@/methods/clients/queries/clientsQuery'
import projectsQuery from '@/methods/clients/queries/projectsQuery'
import billQuery from '@/methods/invoices/queries/billQuery'
import invoiceSettingsQuery from '@/methods/invoices/queries/invoiceSettingsQuery'
import BillForm from './BillForm'
import BillSkeleton from './BillSkeleton'
import BillView from './BillView'

const route = getRouteApi('/admin/invoices/$id')

// One invoice: a draft as the form, an issued invoice to read.
export default function BillPage() {
  const { id } = route.useParams()
  const navigate = useNavigate()
  const bill = useQuery({ ...billQuery(id), retry: false })
  const settings = useQuery(invoiceSettingsQuery())
  const clients = useQuery(clientsQuery({ includeArchived: true }))
  const projects = useQuery(projectsQuery({ includeArchived: true }))

  if (bill.isError) {
    return (
      <Empty title="Diese Rechnung gibt es nicht.">
        <Button onClick={() => void navigate({ to: '/admin/invoices' })}>
          Alle Rechnungen anzeigen
        </Button>
      </Empty>
    )
  }

  if (!bill.data || !settings.data || !clients.data || !projects.data) {
    return <BillSkeleton />
  }

  return bill.data.status === 'draft' ? (
    <BillForm
      key={bill.data.id}
      bill={bill.data}
      settings={settings.data}
      clients={clients.data}
      projects={projects.data}
    />
  ) : (
    <BillView key={bill.data.id} bill={bill.data} />
  )
}
