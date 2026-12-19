export default interface ConstructionLine {
  x1: string
  y1: string
  x2: string
  y2: string
  primary: boolean
  // Position in the draw-in sequence, 0 to 5.
  step: number
}
