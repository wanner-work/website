import type LogoPoint from './LogoPoint'

// A corner of the logo held by a pointer, in logo units.
export default interface CornerDrag {
  pointerId: number
  // Index of the corner, see LogoGeometry.
  vertex: number
  // The edge measured while dragging, one of the two at the corner.
  edge: number
  // Where the corner was when it was grabbed, for Escape.
  start: LogoPoint
  // Offset from the corner to the pointer when it was grabbed.
  grab: LogoPoint
  pointer: LogoPoint
}
