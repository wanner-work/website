import LOGO from '@/constants/LOGO'
import type LogoPoint from '@/interfaces/brand/LogoPoint'

// Extends the line through two points until it meets the edge of LOGO.reach.
// Two equal points, or a line that misses the reach, give an empty line.
export default function clipLine(from: LogoPoint, to: LogoPoint) {
  const { left, top, right, bottom } = LOGO.reach
  const dx = to.x - from.x
  const dy = to.y - from.y
  const empty = {
    x1: from.x.toFixed(2),
    y1: from.y.toFixed(2),
    x2: from.x.toFixed(2),
    y2: from.y.toFixed(2)
  }

  if (dx === 0 && dy === 0) {
    return empty
  }
  const limits = [
    dx === 0 ? null : (left - from.x) / dx,
    dx === 0 ? null : (right - from.x) / dx,
    dy === 0 ? null : (top - from.y) / dy,
    dy === 0 ? null : (bottom - from.y) / dy
  ].filter((value) => value !== null)
  const start = Math.max(
    ...limits.filter((value) => {
      const point = { x: from.x + dx * value, y: from.y + dy * value }

      return (
        value <= 0 &&
        point.x >= left - 0.01 &&
        point.x <= right + 0.01 &&
        point.y >= top - 0.01 &&
        point.y <= bottom + 0.01
      )
    })
  )
  const end = Math.min(
    ...limits.filter((value) => {
      const point = { x: from.x + dx * value, y: from.y + dy * value }

      return (
        value >= 1 &&
        point.x >= left - 0.01 &&
        point.x <= right + 0.01 &&
        point.y >= top - 0.01 &&
        point.y <= bottom + 0.01
      )
    })
  )

  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return empty
  }

  return {
    x1: (from.x + dx * start).toFixed(2),
    y1: (from.y + dy * start).toFixed(2),
    x2: (from.x + dx * end).toFixed(2),
    y2: (from.y + dy * end).toFixed(2)
  }
}
