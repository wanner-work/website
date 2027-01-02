import type Address from '@/interfaces/clients/Address'

// The lines below the name. Abroad, the country code leads the postal code.
export default function getAddressLines(address: Address) {
  const country = address.country === 'CH' ? '' : `${address.country}-`

  return [
    `${address.street} ${address.houseNumber}`.trim(),
    `${country}${address.postalCode} ${address.city}`.trim()
  ].filter(Boolean)
}
