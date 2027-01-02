import getMod97 from '@/methods/invoices/iban/getMod97'

// The creditor reference (ISO 11649) of an invoice number:
// "2027-001" → "RF" + check digits + "2027001".
export default function createReference(number: string) {
  const body = number.replaceAll(/[^0-9A-Za-z]/g, '').toUpperCase()
  const check = 98 - getMod97(`${body}RF00`)

  return `RF${String(check).padStart(2, '0')}${body}`
}
