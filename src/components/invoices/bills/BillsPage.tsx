import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import Button from '@/components/admin/ui/Button'
import Empty from '@/components/admin/ui/Empty'
import ListMore from '@/components/admin/ui/list/ListMore'
import ListSkeleton from '@/components/admin/ui/ListSkeleton'
import PageHeader from '@/components/admin/ui/PageHeader'
import Segmented from '@/components/admin/ui/Segmented'
import TableSkeleton from '@/components/admin/ui/TableSkeleton'
import BILL from '@/constants/invoices/BILL'
import billsQuery from '@/methods/invoices/queries/billsQuery'
import type BillStatus from '@/types/invoices/BillStatus'
import BillTable from './BillTable'

const route = getRouteApi('/admin/invoices/')

// How many invoices the list shows before «Mehr anzeigen».
const CAP = 20

export default function BillsPage() {
  const { status } = route.useSearch()
  const navigate = route.useNavigate()
  const [expanded, setExpanded] = useState(false)
  const bills = useQuery(billsQuery())
  const shown = (bills.data ?? []).filter(
    (bill) => !status || bill.status === status
  )
  const write = () => {
    void navigate({ to: '/admin/invoices/new' })
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Rechnungen">
        <Button variant="primary" onClick={write}>
          <Plus /> Rechnung schreiben
        </Button>
      </PageHeader>

      {bills.isPending ? (
        <>
          <div className="h-11 md:h-9" />
          <TableSkeleton rows={5} columns={6} cue className="max-md:hidden" />
          <ListSkeleton rows={5} lines={2} className="md:hidden" />
        </>
      ) : bills.data?.length === 0 ? (
        <Empty title="Noch keine Rechnungen geschrieben." />
      ) : (
        <>
          <Segmented<BillStatus | 'all'>
            label="Status"
            className="max-md:flex max-md:w-full md:self-start"
            value={status ?? 'all'}
            onChange={(value) =>
              void navigate({
                search: { status: value === 'all' ? undefined : value }
              })
            }
            options={[
              { value: 'all', label: 'Alle' },
              { value: 'draft', label: BILL.statuses.draft },
              { value: 'open', label: BILL.statuses.open },
              { value: 'paid', label: BILL.statuses.paid }
            ]}
          />
          {shown.length === 0 ? (
            <Empty role="status" title="Keine Rechnungen mit diesem Status." />
          ) : (
            <div>
              <BillTable bills={expanded ? shown : shown.slice(0, CAP)} />
              {shown.length > CAP && (
                <ul>
                  <ListMore
                    expanded={expanded}
                    onToggle={() => setExpanded(!expanded)}
                  />
                </ul>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
