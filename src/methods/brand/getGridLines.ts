import LOGO from '@/constants/LOGO'

// A grid in logo units, aligned to the corners of the mark.
export default function getGridLines() {
  const { left, top, right, bottom } = LOGO.reach
  const step = LOGO.grid
  const lines: string[] = []

  for (let x = Math.ceil(left / step) * step; x <= right; x += step) {
    lines.push(`M${x} ${top}V${bottom}`)
  }

  for (let y = Math.ceil(top / step) * step; y <= bottom; y += step) {
    lines.push(`M${left} ${y}H${right}`)
  }

  return lines.join('')
}
