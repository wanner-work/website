import type Address from '@/interfaces/clients/Address'

// Everything the payment part of a QR-bill shows and encodes.
export default interface Payment {
  iban: string
  creditor: Address
  debtor: Address
  amount: number
  reference: string
  message: string
}
