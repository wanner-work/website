import { StyleSheet } from '@react-pdf/renderer'
import PDF_COLORS from '../../../constants/pdf/PDF_COLORS'
import createPdfStyles from '../../pdf/createPdfStyles'

const { muted, faint } = PDF_COLORS

// Styles of the invoice: the shared look plus its columns and the place of
// the payment part, which fills the lowest 105 mm of the last page.
export default function createBillStyles() {
  const base = createPdfStyles()

  return {
    ...base,
    ...StyleSheet.create({
      // Tighter than a report, so a usual invoice and its payment part share
      // one page.
      page: { ...base.page, paddingTop: 36 },
      title: { ...base.title, marginTop: 20 },
      stats: { ...base.stats, marginTop: 14 },
      stat: { ...base.stat, paddingVertical: 7 },
      statFirst: { ...base.statFirst, paddingVertical: 7 },
      section: { marginTop: 14 },
      row: { ...base.row, paddingVertical: 4 },
      columnPeriod: { width: 84, paddingRight: 8 },
      columnDescription: { flexGrow: 1, flexBasis: 0, paddingRight: 8 },
      columnQuantity: { width: 76, textAlign: 'right' },
      columnPrice: { width: 72, textAlign: 'right' },
      columnTotal: { width: 76, textAlign: 'right' },
      columnMuted: { color: muted },
      line: { alignItems: 'flex-start' },
      sum: { fontSize: 11, paddingVertical: 6, gap: 16 },
      note: { marginTop: 8 },
      // Reaches through the bottom padding of the page (64) to its edge.
      slip: {
        height: '105mm',
        marginTop: 'auto',
        marginBottom: -64,
        marginHorizontal: -48
      },
      // Keeps the text above away from the slip.
      gap: {
        height: 28,
        paddingTop: 4,
        alignItems: 'flex-end',
        color: faint,
        fontSize: 7,
        // For its rendered text, see the shared footer style.
        lineHeight: 0
      }
    })
  }
}
