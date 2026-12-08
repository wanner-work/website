import type LogoPoint from '@/interfaces/brand/LogoPoint'

interface Options {
  // Where the corner started, in logo units.
  origin: LogoPoint
  // How close a point has to come to snap, in logo units.
  threshold: number
  // Spacing of the grid, in logo units.
  step: number
}

// Pulls a dragged corner onto its original position, or per axis onto the
// grid or its original line, when it comes close enough.
export default function snapPoint(point: LogoPoint, options: Options) {
  const { origin, threshold, step } = options

  if (Math.hypot(point.x - origin.x, point.y - origin.y) <= threshold) {
    return { x: origin.x, y: origin.y, snapX: true, snapY: true }
  }

  const axis = (value: number, original: number) => {
    const nearest = [Math.round(value / step) * step, original]
      .map((candidate) => ({
        candidate,
        distance: Math.abs(candidate - value)
      }))
      .toSorted((first, second) => first.distance - second.distance)[0]

    return nearest.distance <= threshold ? nearest.candidate : null
  }
  const x = axis(point.x, origin.x)
  const y = axis(point.y, origin.y)

  return {
    x: x ?? point.x,
    y: y ?? point.y,
    snapX: x !== null,
    snapY: y !== null
  }
}
