export default function formatQuantity(quantity: number) {
  return new Intl.NumberFormat('de-CH', { maximumFractionDigits: 3 }).format(
    quantity
  )
}
