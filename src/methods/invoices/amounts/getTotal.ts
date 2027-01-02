import getLineTotal from './getLineTotal'

interface Line {
  quantity: number
  unitPrice: number
}

export default function getTotal(lines: Line[]) {
  const centimes = lines.reduce(
    (sum, line) =>
      sum + Math.round(getLineTotal(line.quantity, line.unitPrice) * 100),
    0
  )

  return centimes / 100
}
