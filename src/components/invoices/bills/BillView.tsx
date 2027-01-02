import { useNavigate } from '@tanstack/react-router'
import { FileDown } from 'lucide-react'
import Button from '@/components/admin/ui/Button'
import PageHeader from '@/components/admin/ui/PageHeader'
import BILL from '@/constants/invoices/BILL'
import useBillMutations from '@/hooks/invoices/useBillMutations'
import getAddressLines from '@/methods/clients/getAddressLines'
import formatDay from '@/methods/invoices/format/formatDay'
import getParagraphs from '@/methods/invoices/text/getParagraphs'
import cn from '@/methods/ui/cn'
import type Bill from '@/types/invoices/Bill'
import BillFact from './BillFact'
import BillLines from './BillLines'
import BillState from './BillState'
import ReopenBill from './ReopenBill'

interface Props {
  bill: Bill
}

// An issued invoice: its PDF, its state and what it says.
export default function BillView({ bill }: Props) {
  const navigate = useNavigate()
  const { pdf, status, duplicate } = useBillMutations()
  const paid = bill.status === 'paid'

  const copy = async () => {
    const { id } = await duplicate.mutateAsync({ id: bill.id })

    await navigate({ to: '/admin/invoices/$id', params: { id } })
  }

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title={`${BILL.headings[bill.kind]} ${bill.number}`}>
        <Button
          variant="ghost"
          pending={duplicate.isPending}
          onClick={() => void copy().catch(() => undefined)}
        >
          Duplizieren
        </Button>
        {!paid && <ReopenBill bill={bill} />}
        <Button
          pending={status.isPending}
          onClick={() =>
            status.mutate({ id: bill.id, status: paid ? 'open' : 'paid' })
          }
        >
          {paid ? 'Zahlung zurücknehmen' : 'Als bezahlt markieren'}
        </Button>
        <Button
          variant="primary"
          sound=""
          pending={pdf.isPending}
          onClick={() => pdf.mutate(bill.id)}
        >
          <FileDown /> PDF laden
        </Button>
      </PageHeader>

      <dl
        className={cn(
          'grid grid-cols-2 gap-6 border-t border-line pt-5',
          bill.project ? 'md:grid-cols-5' : 'md:grid-cols-4'
        )}
      >
        <BillFact label="Kunde">
          {[bill.recipient.name, ...getAddressLines(bill.recipient)].map(
            (line, index) => (
              <span key={`${index}-${line}`} className="block">
                {line}
              </span>
            )
          )}
        </BillFact>
        {bill.project && (
          <BillFact label="Projekt">{bill.project.name}</BillFact>
        )}
        <BillFact label="Datum">{formatDay(bill.issuedOn)}</BillFact>
        <BillFact label="Zahlbar bis">{formatDay(bill.dueOn)}</BillFact>
        <BillFact label="Status">
          <BillState bill={bill} />
          {bill.paidOn && (
            <span className="block">{formatDay(bill.paidOn)}</span>
          )}
        </BillFact>
      </dl>

      {bill.text && (
        <div className="max-w-prose space-y-3 text-sm">
          {getParagraphs(bill.text).map((paragraph, index) => (
            <p key={`${index}-${paragraph}`} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>
      )}

      <BillLines bill={bill} />

      {bill.note && (
        <p className="max-w-prose text-sm whitespace-pre-line">{bill.note}</p>
      )}
    </div>
  )
}
