// Francs with two decimals: 1950 → "1’950.00".
export default function formatAmount(amount: number) {
  return new Intl.NumberFormat('de-CH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}
