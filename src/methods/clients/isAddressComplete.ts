import type Address from '@/interfaces/clients/Address'

// What an invoice needs of an address: a postal code and a city.
export default function isAddressComplete(
  address: Pick<Address, 'postalCode' | 'city'>
) {
  return address.postalCode !== '' && address.city !== ''
}
