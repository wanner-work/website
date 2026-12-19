import LOGO from '@/constants/LOGO'
import type ConstructionLine from '@/interfaces/brand/ConstructionLine'
import type LogoPoint from '@/interfaces/brand/LogoPoint'
import clipLine from '@/methods/brand/clipLine'

// The construction lines of the logo: the top and bottom of the mark and the
// edges of the slashes and the flag, extended across the hero.
export default function getConstructionLines(
  shapes: LogoPoint[][] = LOGO.shapes.map((shape) => shape.points)
) {
  const [first, second, flag] = shapes
  const line = (
    from: LogoPoint,
    to: LogoPoint,
    primary: boolean,
    step: number
  ): ConstructionLine => ({ ...clipLine(from, to), primary, step })

  return [
    line({ x: 0, y: 0 }, { x: 1, y: 0 }, true, 0),
    line({ x: 0, y: LOGO.height }, { x: 1, y: LOGO.height }, true, 1),
    line(first[0], first[3], true, 2),
    line(first[1], first[2], true, 2),
    line(second[0], second[3], true, 3),
    line(second[1], second[2], true, 3),
    line(flag[1], flag[2], true, 4),
    line({ x: 0, y: 0 }, { x: 0, y: 1 }, false, 1),
    line({ x: LOGO.width, y: 0 }, { x: LOGO.width, y: 1 }, false, 1),
    line({ x: 0, y: first[2].y }, { x: 1, y: first[2].y }, false, 4),
    line(first[2], first[3], false, 5),
    line(second[2], second[3], false, 5)
  ]
}
