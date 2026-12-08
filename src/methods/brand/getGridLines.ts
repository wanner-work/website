import LOGO from '@/constants/LOGO'

// A grid in logo units, aligned to the corners of the mark, over an area in
// logo units (the reach of the hero by default).
export default function getGridLines(area = LOGO.reach) {
  const { left, top, right, bottom } = area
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
