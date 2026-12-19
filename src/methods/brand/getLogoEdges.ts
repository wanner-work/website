import LOGO from '@/constants/LOGO'
import type LogoEdge from '@/interfaces/brand/LogoEdge'
import type LogoPoint from '@/interfaces/brand/LogoPoint'

// Every edge of the three shapes, with its angle and length.
export default function getLogoEdges(
  shapes: LogoPoint[][] = LOGO.shapes.map((shape) => shape.points)
) {
  return shapes.flatMap((points, index) =>
    points.map((from, pointIndex): LogoEdge => {
      const to = points[(pointIndex + 1) % points.length]
      const dx = to.x - from.x
      const dy = to.y - from.y

      return {
        shape: index,
        from,
        to,
        angle: (Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI,
        length: Math.hypot(dx, dy)
      }
    })
  )
}
