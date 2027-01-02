import { useNavigate } from '@tanstack/react-router'
import List from '@/components/admin/ui/list/List'
import ListRow from '@/components/admin/ui/list/ListRow'
import Table from '@/components/admin/ui/table/Table'
import TableBody from '@/components/admin/ui/table/TableBody'
import TableCell from '@/components/admin/ui/table/TableCell'
import TableHead from '@/components/admin/ui/table/TableHead'
import TableHeader from '@/components/admin/ui/table/TableHeader'
import TableRow from '@/components/admin/ui/table/TableRow'
import formatAmount from '@/methods/invoices/format/formatAmount'
import formatDay from '@/methods/invoices/format/formatDay'
import type Bill from '@/types/invoices/Bill'
import BillState from './BillState'

interface Props {
  bills: Bill[]
}

// Invoices as a framed table, on phones as a list. A row opens the invoice.
export default function BillTable({ bills }: Props) {
  const navigate = useNavigate()
  const open = (bill: Bill) => {
    void navigate({ to: '/admin/invoices/$id', params: { id: bill.id } })
  }

  const mobile = (
    <List>
      {bills.map((bill) => (
        <ListRow
          key={bill.id}
          title={bill.title}
          subtitle={
            <span className="flex gap-2">
              <span className="truncate">{bill.recipient.name}</span>
              <BillState bill={bill} />
            </span>
          }
          aside={formatAmount(bill.total)}
          onClick={() => open(bill)}
        />
      ))}
    </List>
  )

  return (
    <Table mobile={mobile}>
      <colgroup>
        <col className="w-28" />
        <col />
        <col className="w-52" />
        <col className="w-36" />
        <col className="w-32" />
        <col className="w-36" />
        <col className="w-12 md:w-14" />
      </colgroup>
      <TableHeader cue>
        <TableHead>Nummer</TableHead>
        <TableHead>Titel</TableHead>
        <TableHead>Empfänger</TableHead>
        <TableHead>Datum</TableHead>
        <TableHead>Status</TableHead>
        <TableHead numeric>CHF</TableHead>
      </TableHeader>
      <TableBody>
        {bills.map((bill) => (
          <TableRow
            key={bill.id}
            label={`${bill.title} öffnen`}
            onActivate={() => open(bill)}
          >
            <TableCell muted>
              <span className="tabular-nums">{bill.number ?? '–'}</span>
            </TableCell>
            <TableCell>
              <span className="block truncate">{bill.title}</span>
            </TableCell>
            <TableCell>
              <span className="block truncate">{bill.recipient.name}</span>
            </TableCell>
            <TableCell muted className="whitespace-nowrap">
              <span className="tabular-nums">
                {formatDay(bill.issuedOn, 'd. MMM yyyy')}
              </span>
            </TableCell>
            <TableCell>
              <BillState bill={bill} />
            </TableCell>
            <TableCell numeric>{formatAmount(bill.total)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
