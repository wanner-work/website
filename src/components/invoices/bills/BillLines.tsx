import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import Table from '@/components/admin/ui/table/Table'
import TableBody from '@/components/admin/ui/table/TableBody'
import TableCell from '@/components/admin/ui/table/TableCell'
import TableFooter from '@/components/admin/ui/table/TableFooter'
import TableHead from '@/components/admin/ui/table/TableHead'
import TableHeader from '@/components/admin/ui/table/TableHeader'
import TableRow from '@/components/admin/ui/table/TableRow'
import formatAmount from '@/methods/invoices/format/formatAmount'
import formatQuantity from '@/methods/invoices/format/formatQuantity'
import type Bill from '@/types/invoices/Bill'

interface Props {
  bill: Bill
}

// The title and lines of an issued invoice, with the columns of its PDF.
export default function BillLines({ bill }: Props) {
  const showPeriod = bill.positions.some((line) => line.period)
  const showQuantity = bill.positions.some(
    (line) => line.quantity !== 1 || line.unit
  )
  const columns = 1 + (showPeriod ? 1 : 0) + (showQuantity ? 2 : 0)
  const quantity = (line: Bill['positions'][number]) =>
    `${formatQuantity(line.quantity)} ${line.unit}`.trim()

  const mobile = (
    <List>
      {bill.positions.map((line) => (
        <ListItem
          key={line.id}
          title={line.description}
          subtitle={
            (line.period || showQuantity) && (
              <span className="flex gap-2">
                {line.period && <span>{line.period}</span>}
                {showQuantity && <span>{quantity(line)}</span>}
              </span>
            )
          }
          aside={formatAmount(line.total)}
        />
      ))}
      <ListItem title="Total CHF" aside={formatAmount(bill.total)} />
    </List>
  )

  return (
    <section>
      <h2 className="mb-3 text-body font-medium">{bill.title}</h2>
      <Table mobile={mobile}>
        <colgroup>
          {showPeriod && <col className="w-36" />}
          <col />
          {showQuantity && <col className="w-32" />}
          {showQuantity && <col className="w-32" />}
          <col className="w-36" />
        </colgroup>
        <TableHeader>
          {showPeriod && <TableHead>Zeitraum</TableHead>}
          <TableHead>Beschreibung</TableHead>
          {showQuantity && <TableHead numeric>Menge</TableHead>}
          {showQuantity && <TableHead numeric>Preis</TableHead>}
          <TableHead numeric>CHF</TableHead>
        </TableHeader>
        <TableBody>
          {bill.positions.map((line) => (
            <TableRow key={line.id}>
              {showPeriod && <TableCell muted>{line.period}</TableCell>}
              <TableCell>{line.description}</TableCell>
              {showQuantity && (
                <TableCell numeric muted>
                  {quantity(line)}
                </TableCell>
              )}
              {showQuantity && (
                <TableCell numeric muted>
                  {formatAmount(line.unitPrice)}
                </TableCell>
              )}
              <TableCell numeric>{formatAmount(line.total)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableCell colSpan={columns}>Total</TableCell>
          <TableCell numeric>{formatAmount(bill.total)}</TableCell>
        </TableFooter>
      </Table>
    </section>
  )
}
