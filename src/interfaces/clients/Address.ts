// A structured postal address, the only kind the Swiss QR-bill allows.
export default interface Address {
  name: string
  street: string
  houseNumber: string
  postalCode: string
  city: string
  // ISO 3166-1 alpha-2, e.g. "CH".
  country: string
}
