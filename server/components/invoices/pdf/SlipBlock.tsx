import { Text, View } from '@react-pdf/renderer'
import createSlipStyles from '../../../methods/invoices/pdf/createSlipStyles'

const SLIP = createSlipStyles()

interface Props {
  label: string
  lines: string[]
  // The smaller type of the receipt.
  small?: boolean
}

export default function SlipBlock({ label, lines, small }: Props) {
  return (
    <View style={small ? SLIP.receiptBlock : SLIP.paymentBlock}>
      <Text style={small ? SLIP.receiptLabel : SLIP.paymentLabel}>{label}</Text>
      {lines.map((line, index) => (
        <Text key={`${index}-${line}`}>{line}</Text>
      ))}
    </View>
  )
}
