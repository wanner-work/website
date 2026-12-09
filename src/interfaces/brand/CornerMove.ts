import type LogoPoint from './LogoPoint'

// A corner of the logo going from one place to another, in logo units.
export default interface CornerMove {
  // Index of the corner, see LogoGeometry.
  vertex: number
  from: LogoPoint
  to: LogoPoint
}
