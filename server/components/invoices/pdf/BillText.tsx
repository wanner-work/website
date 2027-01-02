import { Text, View } from '@react-pdf/renderer'
import getParagraphs from '@/methods/invoices/text/getParagraphs'
import createBillStyles from '../../../methods/invoices/pdf/createBillStyles'

const PDF = createBillStyles()

interface Props {
  text: string
}

// The free text of the invoice, above its lines, in its paragraphs.
export default function BillText({ text }: Props) {
  const paragraphs = getParagraphs(text)

  if (paragraphs.length === 0) {
    return null
  }

  return (
    <View style={PDF.text}>
      {paragraphs.map((paragraph, index) => (
        <Text key={`${index}-${paragraph}`}>{paragraph}</Text>
      ))}
    </View>
  )
}
