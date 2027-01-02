import type Address from '../clients/Address'

// Who writes the invoices and gets the money.
export default interface Sender extends Address {
  email: string
  website: string
  iban: string
}
