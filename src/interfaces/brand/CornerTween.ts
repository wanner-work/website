import type LogoPoint from './LogoPoint'

// Corners easing back to where they were drawn.
export default interface CornerTween {
  vertices: number[]
  from: LogoPoint[]
  to: LogoPoint[]
  // performance.now() at the start, in milliseconds.
  start: number
  duration: number
}
