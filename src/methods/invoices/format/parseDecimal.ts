// A typed number: "1'950.50", "1950,5" or "-20". Null when it is none or has
// more decimals than allowed.
export default function parseDecimal(text: string, decimals: number) {
  const plain = text.replaceAll(/[\s'’]/g, '').replace(',', '.')
  const match = /^-?\d+(?:\.(\d*))?$/.exec(plain)

  if (!match || (match[1]?.length ?? 0) > decimals) {
    return null
  }

  return Number(plain)
}
