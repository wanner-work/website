import { useQuery } from '@tanstack/react-query'
import Figure from '@/components/admin/figure/Figure'
import billsQuery from '@/methods/invoices/queries/billsQuery'

// The cover of Invoices on the apps page: the money still to come and who
// owes it.
export default function InvoicesPreview() {
  const bills = useQuery(billsQuery())
  const open = (bills.data ?? []).filter((bill) => bill.status === 'open')
  const overdue = open.filter((bill) => bill.overdue).length
  const centimes = open.reduce(
    (sum, bill) => sum + Math.round(bill.total * 100),
    0
  )
  const names = [...new Set(open.map((bill) => bill.recipient.name))]

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-meta md:p-5">
      <div className="flex justify-between gap-4">
        <span>
          Fig. 3 <span className="text-muted">Open invoices</span>
        </span>
        <span className="text-muted tabular-nums">
          {overdue > 0 ? `${overdue} overdue` : `${open.length} open`}
        </span>
      </div>
      <p className="flex items-baseline gap-2 font-sans font-medium">
        <Figure
          value={centimes / 100}
          size="figure"
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
        />
        <span className="text-lead text-muted">CHF</span>
      </p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-muted">
        {names.length > 0 ? (
          names.slice(0, 3).map((name) => <li key={name}>{name}</li>)
        ) : (
          <li>Nothing open</li>
        )}
      </ul>
    </div>
  )
}
