import getMod97 from './getMod97'
import normalizeIban from './normalizeIban'

// Whether the text is a Swiss or Liechtenstein IBAN the invoices can use. A
// QR-IBAN (bank number 30000 to 31999) is refused: it needs another kind of
// reference than the creditor reference printed on the invoices.
export default function isIban(text: string) {
  const iban = normalizeIban(text)

  if (!/^(CH|LI)\d{7}[\dA-Z]{12}$/.test(iban)) {
    return false
  }

  const bank = Number(iban.slice(4, 9))

  return (
    (bank < 30_000 || bank > 31_999) &&
    getMod97(iban.slice(4) + iban.slice(0, 4)) === 1
  )
}
