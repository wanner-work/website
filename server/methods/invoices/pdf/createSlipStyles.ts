import { StyleSheet } from '@react-pdf/renderer'

// The payment part with receipt (Style Guide QR-bill): 210 × 105 mm, all
// places and font sizes as prescribed, black on white.
export default function createSlipStyles() {
  return StyleSheet.create({
    slip: {
      position: 'relative',
      width: '210mm',
      height: '105mm',
      fontFamily: ['Liberation Sans', 'Liberation Sans Extended'],
      fontWeight: 400,
      color: '#000000'
    },
    hint: {
      position: 'absolute',
      top: -11,
      left: 0,
      width: '210mm',
      textAlign: 'center',
      fontSize: 7,
      lineHeight: 1
    },
    lineTop: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '210mm',
      borderTopWidth: 0.5,
      borderTopColor: '#000000'
    },
    lineSide: {
      position: 'absolute',
      top: 0,
      left: '62mm',
      height: '105mm',
      borderLeftWidth: 0.5,
      borderLeftColor: '#000000'
    },
    title: {
      position: 'absolute',
      top: '5mm',
      fontSize: 11,
      fontWeight: 700,
      lineHeight: 1
    },
    receiptTitle: { left: '5mm' },
    paymentTitle: { left: '67mm' },
    receiptText: {
      position: 'absolute',
      top: '12mm',
      left: '5mm',
      width: '52mm',
      fontSize: 8,
      lineHeight: 1.125
    },
    receiptAmount: {
      position: 'absolute',
      top: '68mm',
      left: '5mm',
      width: '52mm',
      flexDirection: 'row',
      gap: '4mm',
      fontSize: 8,
      lineHeight: 1.125
    },
    acceptance: {
      position: 'absolute',
      top: '82mm',
      left: '5mm',
      width: '52mm',
      textAlign: 'right',
      fontSize: 6,
      fontWeight: 700
    },
    code: { position: 'absolute', top: '17mm', left: '67mm' },
    paymentAmount: {
      position: 'absolute',
      top: '68mm',
      left: '67mm',
      width: '51mm',
      flexDirection: 'row',
      gap: '5mm',
      fontSize: 10,
      lineHeight: 1.1
    },
    paymentText: {
      position: 'absolute',
      top: '5mm',
      left: '118mm',
      width: '87mm',
      fontSize: 10,
      lineHeight: 1.1
    },
    receiptLabel: { fontSize: 6, fontWeight: 700, lineHeight: 1.5 },
    paymentLabel: { fontSize: 8, fontWeight: 700, lineHeight: 1.375 },
    receiptBlock: { marginBottom: 7 },
    paymentBlock: { marginBottom: 9 }
  })
}
