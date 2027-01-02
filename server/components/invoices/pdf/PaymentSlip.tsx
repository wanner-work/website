import { Text, View } from '@react-pdf/renderer'
import getAddressLines from '@/methods/clients/getAddressLines'
import formatGroups from '@/methods/invoices/format/formatGroups'
import type Payment from '../../../interfaces/invoices/Payment'
import createSlipStyles from '../../../methods/invoices/pdf/createSlipStyles'
import createQrPayload from '../../../methods/invoices/qr/createQrPayload'
import SlipBlock from './SlipBlock'
import SwissQrCode from './SwissQrCode'

const SLIP = createSlipStyles()

interface Props {
  payment: Payment
}

// The payment part with receipt of the Swiss QR-bill.
export default function PaymentSlip({ payment }: Props) {
  const account = [
    formatGroups(payment.iban),
    payment.creditor.name,
    ...getAddressLines(payment.creditor)
  ]
  const debtor = [payment.debtor.name, ...getAddressLines(payment.debtor)]
  const reference = [formatGroups(payment.reference)]
  // Thousands are separated by a space here, not by an apostrophe.
  const amount = payment.amount
    .toFixed(2)
    .replaceAll(/\B(?=(\d{3})+(?!\d))/g, ' ')

  return (
    <View style={SLIP.slip}>
      <Text style={SLIP.hint}>Vor der Einzahlung abzutrennen</Text>
      <View style={SLIP.lineTop} />
      <View style={SLIP.lineSide} />

      <Text style={[SLIP.title, SLIP.receiptTitle]}>Empfangsschein</Text>
      <View style={SLIP.receiptText}>
        <SlipBlock small label="Konto / Zahlbar an" lines={account} />
        <SlipBlock small label="Referenz" lines={reference} />
        <SlipBlock small label="Zahlbar durch" lines={debtor} />
      </View>
      <View style={SLIP.receiptAmount}>
        <SlipBlock small label="Währung" lines={['CHF']} />
        <SlipBlock small label="Betrag" lines={[amount]} />
      </View>
      <Text style={SLIP.acceptance}>Annahmestelle</Text>

      <Text style={[SLIP.title, SLIP.paymentTitle]}>Zahlteil</Text>
      <View style={SLIP.code}>
        <SwissQrCode payload={createQrPayload(payment)} />
      </View>
      <View style={SLIP.paymentAmount}>
        <SlipBlock label="Währung" lines={['CHF']} />
        <SlipBlock label="Betrag" lines={[amount]} />
      </View>
      <View style={SLIP.paymentText}>
        <SlipBlock label="Konto / Zahlbar an" lines={account} />
        <SlipBlock label="Referenz" lines={reference} />
        <SlipBlock
          label="Zusätzliche Informationen"
          lines={[payment.message]}
        />
        <SlipBlock label="Zahlbar durch" lines={debtor} />
      </View>
    </View>
  )
}
