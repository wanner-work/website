import { StyleSheet } from '@react-pdf/renderer'
import PDF_COLORS from '../../../constants/pdf/PDF_COLORS'
import createPdfStyles from '../../pdf/createPdfStyles'

const { muted } = PDF_COLORS

// Styles of the PDF report: the shared look plus its days and columns.
export default function createReportStyles() {
  return {
    ...createPdfStyles(),
    ...StyleSheet.create({
      stats: { flexDirection: 'row', columnGap: 24, marginTop: 20 },
      statTotal: { flexGrow: 1.6, flexBasis: 0 },
      stat: { flexGrow: 1, flexBasis: 0 },
      statLabel: { color: muted, fontSize: 8, marginBottom: 3 },
      statValue: { fontSize: 12, fontWeight: 500 },
      decimalHours: { color: muted, fontSize: 8, marginTop: 2 },
      day: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        paddingVertical: 3,
        fontWeight: 600
      },
      columnName: { flexGrow: 1, flexBasis: 0, paddingRight: 8 },
      columnProject: { width: 160, paddingRight: 8 },
      columnProjectNarrow: { width: 120, paddingRight: 8 },
      columnPerson: { width: 90, paddingRight: 8, color: muted },
      columnDescription: { flexGrow: 1, flexBasis: 0, paddingRight: 8 },
      columnTime: { width: 70, color: muted },
      columnHours: { width: 52, textAlign: 'right' },
      columnShare: { width: 44, textAlign: 'right', color: muted }
    })
  }
}
