import { Text, View } from '@react-pdf/renderer'
import formatAmount from '@/methods/invoices/format/formatAmount'
import formatDay from '@/methods/invoices/format/formatDay'
import createBillStyles from '../../../methods/invoices/pdf/createBillStyles'
import type Bill from '../../../types/invoices/Bill'

const PDF = createBillStyles()

interface Props {
  bill: Bill
}

export default function BillFacts({ bill }: Props) {
  return (
    <View style={PDF.stats}>
      <View style={PDF.statFirst}>
        <Text style={PDF.label}>Total CHF</Text>
        <Text>{formatAmount(bill.total)}</Text>
      </View>
      <View style={PDF.stat}>
        <Text style={PDF.label}>Datum</Text>
        <Text>{formatDay(bill.issuedOn)}</Text>
      </View>
      <View style={PDF.stat}>
        <Text style={PDF.label}>Zahlbar bis</Text>
        <Text>{formatDay(bill.dueOn)}</Text>
      </View>
    </View>
  )
}
