import type LogoPoint from '@/interfaces/brand/LogoPoint'

export default function getNearestVertex(
  vertices: LogoPoint[],
  point: LogoPoint
) {
  let nearest = 0
  let distance = Infinity

  for (const [index, vertex] of vertices.entries()) {
    const current = Math.hypot(point.x - vertex.x, point.y - vertex.y)

    if (current < distance) {
      distance = current
      nearest = index
    }
  }

  return nearest
}
