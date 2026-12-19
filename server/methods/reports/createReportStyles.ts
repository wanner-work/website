import { StyleSheet } from '@react-pdf/renderer'
import REPORT_COLORS from '../../constants/REPORT_COLORS'

const { ink, muted, faint, line } = REPORT_COLORS

// Styles of the PDF report (react-pdf), in points on A4.
export default function createReportStyles() {
  return StyleSheet.create({
    page: {
      paddingTop: 48,
      paddingBottom: 64,
      paddingHorizontal: 48,
      fontFamily: 'Geist',
      fontSize: 9,
      color: ink,
      lineHeight: 1.4
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    },
    brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    brandName: { fontSize: 12, fontWeight: 600, letterSpacing: -0.2 },
    sender: { alignItems: 'flex-end', color: muted, fontSize: 8 },
    recipient: { marginTop: 40, minHeight: 56 },
    recipientName: { fontSize: 10, fontWeight: 600 },
    label: {
      fontSize: 7,
      color: faint,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
      marginBottom: 4
    },
    labelAccent: {
      fontSize: 7,
      color: REPORT_COLORS.mint,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
      marginBottom: 4
    },
    title: {
      marginTop: 24,
      fontSize: 24,
      fontWeight: 500,
      letterSpacing: -0.6,
      lineHeight: 1.2
    },
    subtitle: { color: muted, fontSize: 10, marginTop: 4 },
    muted: { color: muted },
    faint: { color: faint },
    stats: { flexDirection: 'row', gap: 8, marginTop: 20 },
    stat: {
      flexGrow: 1,
      flexBasis: 0,
      borderRadius: 8,
      backgroundColor: REPORT_COLORS.surface,
      padding: 12
    },
    statAccent: {
      flexGrow: 1.4,
      flexBasis: 0,
      borderRadius: 8,
      backgroundColor: ink,
      color: '#FFFFFF',
      padding: 12
    },
    statValue: {
      fontSize: 18,
      fontWeight: 500,
      letterSpacing: -0.4,
      lineHeight: 1.2,
      marginBottom: 2
    },
    section: { marginTop: 24 },
    sectionTitle: { fontSize: 11, fontWeight: 600, marginBottom: 6 },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomWidth: 0.5,
      borderBottomColor: line,
      paddingVertical: 5
    },
    head: {
      flexDirection: 'row',
      borderBottomWidth: 0.5,
      borderBottomColor: ink,
      paddingVertical: 4,
      color: muted,
      fontSize: 7.5
    },
    day: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
      paddingVertical: 3,
      fontWeight: 600
    },
    dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
    total: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      paddingVertical: 6,
      fontWeight: 600
    },
    footer: {
      position: 'absolute',
      bottom: 28,
      left: 48,
      right: 48,
      flexDirection: 'row',
      justifyContent: 'space-between',
      color: faint,
      fontSize: 7
    },
    columnName: {
      flexGrow: 1,
      flexBasis: 0,
      flexDirection: 'row',
      alignItems: 'center'
    },
    columnProject: { width: 120, flexDirection: 'row', alignItems: 'center' },
    columnDescription: { flexGrow: 1, flexBasis: 0, paddingRight: 8 },
    columnTime: { width: 70, color: muted },
    columnHours: { width: 52, textAlign: 'right' },
    columnShare: { width: 44, textAlign: 'right', color: muted }
  })
}
