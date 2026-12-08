import type LogoPoint from './LogoPoint'

export default interface LogoEdge {
  // Index of the shape in LOGO.shapes.
  shape: number
  from: LogoPoint
  to: LogoPoint
  // Angle to the horizontal in degrees, between 0 and 90.
  angle: number
  length: number
}
