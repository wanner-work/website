import { encode } from 'uqr'

// The Swiss QR Code as one SVG path, a unit per module. Error correction M
// is required; the Swiss cross covers its centre.
export default function createQrPath(payload: string) {
  const { data, size } = encode(payload, { ecc: 'M', border: 0 })
  const path = data
    .flatMap((row, y) =>
      row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : ''))
    )
    .join('')

  return { path, size }
}
