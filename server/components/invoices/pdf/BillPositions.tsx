import { Text, View } from '@react-pdf/renderer'
import formatAmount from '@/methods/invoices/format/formatAmount'
import formatQuantity from '@/methods/invoices/format/formatQuantity'
import createBillStyles from '../../../methods/invoices/pdf/createBillStyles'
import type Bill from '../../../types/invoices/Bill'

const PDF = createBillStyles()

interface Props {
  bill: Bill
}

// The lines of the invoice. Period, quantity and price only take a column
// when a line uses them.
export default function BillPositions({ bill }: Props) {
  const showPeriod = bill.positions.some((line) => line.period)
  const showQuantity = bill.positions.some(
    (line) => line.quantity !== 1 || line.unit
  )

  return (
    <View style={PDF.section}>
      <View style={PDF.head} fixed>
        {showPeriod && <Text style={PDF.columnPeriod}>Zeitraum</Text>}
        <Text style={PDF.columnDescription}>Beschreibung</Text>
        {showQuantity && (
          <>
            <Text style={PDF.columnQuantity}>Menge</Text>
            <Text style={PDF.columnPrice}>Preis</Text>
          </>
        )}
        <Text style={PDF.columnTotal}>Betrag</Text>
      </View>
      {bill.positions.map((line) => (
        <View key={line.id} style={[PDF.row, PDF.line]} wrap={false}>
          {showPeriod && <Text style={PDF.columnPeriod}>{line.period}</Text>}
          <Text style={PDF.columnDescription}>{line.description}</Text>
          {showQuantity && (
            <>
              <Text style={[PDF.columnQuantity, PDF.columnMuted]}>
                {`${formatQuantity(line.quantity)} ${line.unit}`.trim()}
              </Text>
              <Text style={[PDF.columnPrice, PDF.columnMuted]}>
                {formatAmount(line.unitPrice)}
              </Text>
            </>
          )}
          <Text style={PDF.columnTotal}>{formatAmount(line.total)}</Text>
        </View>
      ))}
      <View style={[PDF.total, PDF.sum]} wrap={false}>
        <Text style={PDF.totalLabel}>Total CHF</Text>
        <Text style={PDF.totalValue}>{formatAmount(bill.total)}</Text>
      </View>
    </View>
  )
}
