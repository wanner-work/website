import { StyleSheet } from '@react-pdf/renderer'
import PDF_COLORS from '../../../constants/pdf/PDF_COLORS'
import createPdfStyles from '../../pdf/createPdfStyles'

const { muted } = PDF_COLORS

// Styles of the PDF report: the shared look plus its days and columns.
export default function createReportStyles() {
  return {
    ...createPdfStyles(),
    ...StyleSheet.create({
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
