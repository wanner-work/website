import BILL from '@/constants/invoices/BILL'
import type Bill from '@/types/invoices/Bill'

interface Props {
  bill: Bill
}

// The state as plain text. Only an overdue invoice stands out.
export default function BillState({ bill }: Props) {
  return bill.overdue ? (
    <span className="text-warning">Überfällig</span>
  ) : (
    <span className="text-muted">{BILL.statuses[bill.status]}</span>
  )
}
