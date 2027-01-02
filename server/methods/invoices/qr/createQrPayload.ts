import type Address from '@/interfaces/clients/Address'
import type Payment from '../../../interfaces/invoices/Payment'

// The content of the Swiss QR Code, one element per line (Implementation
// Guidelines QR-bill 2.4, chapter 4).
export default function createQrPayload(payment: Payment) {
  const address = (value: Address) => [
    'S',
    value.name,
    value.street,
    value.houseNumber,
    value.postalCode,
    value.city,
    value.country
  ]

  return [
    'SPC',
    '0200',
    '1',
    payment.iban,
    ...address(payment.creditor),
    // The ultimate creditor is reserved and stays empty.
    ...Array.from({ length: 7 }, () => ''),
    payment.amount.toFixed(2),
    'CHF',
    ...address(payment.debtor),
    'SCOR',
    payment.reference,
    payment.message,
    'EPD'
  ].join('\n')
}
