import { Path, Svg, Text, View } from '@react-pdf/renderer'
import LOGO from '@/constants/LOGO'
import PDF_COLORS from '../../constants/pdf/PDF_COLORS'
import createPdfStyles from '../../methods/pdf/createPdfStyles'

const PDF = createPdfStyles()

interface Props {
  sender: string[]
  recipient?: { name: string; lines: string[] }
  // Less space above the recipient, for PDFs that need to fit on a page.
  compact?: boolean
}

// The head of every PDF: the logo, the sender on the right and who it is for.
export default function PdfHeader({ sender, recipient, compact }: Props) {
  const filled = (lines: string[]) => lines.filter((line) => line.trim())

  return (
    <>
      <View style={PDF.header}>
        <View style={PDF.brand}>
          <Svg width={30} height={18} viewBox={LOGO.viewBox}>
            {[LOGO.first, LOGO.second, LOGO.flag].map((path) => (
              <Path key={path} d={path} fill={PDF_COLORS.ink} />
            ))}
          </Svg>
        </View>
        <View style={PDF.sender}>
          {filled(sender).map((line, index) => (
            <Text key={`${index}-${line}`}>{line}</Text>
          ))}
        </View>
      </View>
      {recipient && (
        <View
          style={
            compact ? [PDF.recipient, PDF.recipientCompact] : PDF.recipient
          }
        >
          <Text style={PDF.label}>Für</Text>
          <Text style={PDF.recipientName}>{recipient.name}</Text>
          {filled(recipient.lines).map((line, index) => (
            <Text key={`${index}-${line}`}>{line}</Text>
          ))}
        </View>
      )}
    </>
  )
}
