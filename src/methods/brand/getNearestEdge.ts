import type LogoEdge from '@/interfaces/brand/LogoEdge'
import type LogoPoint from '@/interfaces/brand/LogoPoint'

// The edge closest to a point, measured to the segment, not the line.
export default function getNearestEdge(edges: LogoEdge[], point: LogoPoint) {
  let nearest = 0
  let distance = Infinity

  for (const [index, edge] of edges.entries()) {
    const dx = edge.to.x - edge.from.x
    const dy = edge.to.y - edge.from.y
    const t = Math.min(
      1,
      Math.max(
        0,
        ((point.x - edge.from.x) * dx + (point.y - edge.from.y) * dy) /
          (dx * dx + dy * dy)
      )
    )
    const current = Math.hypot(
      point.x - edge.from.x - dx * t,
      point.y - edge.from.y - dy * t
    )

    if (current < distance) {
      distance = current
      nearest = index
    }
  }

  return nearest
}
