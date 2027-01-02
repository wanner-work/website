// Quantity times price in francs, rounded to the centime. Calculated in whole
// thousandths and centimes, so no binary fractions add up.
export default function getLineTotal(quantity: number, unitPrice: number) {
  const thousandths = Math.round(quantity * 1000)
  const centimes = Math.round(unitPrice * 100)

  return Math.round((thousandths * centimes) / 1000) / 100
}
