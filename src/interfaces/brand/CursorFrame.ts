import type LogoPoint from '@/interfaces/brand/LogoPoint'
import type CursorPhase from '@/types/CursorPhase'

// One frame of the cursor of the home hero, see getCursorFrame.
export default interface CursorFrame {
  phase: CursorPhase
  // Index of the move the cursor is at.
  move: number
  // When the cursor let go of the corner before, in milliseconds since it
  // started (0 for the first move): where the move, or the leave, begins.
  since: number
  // Tip of the cursor in logo units, without the offset below. Where the
  // corner of the move is while it is held.
  hand: LogoPoint
  // Way of the corner of the move from where it was to its home, 0 to 1.
  travel: number
  // Whether the cursor holds the corner.
  held: boolean
  // Tip of the cursor relative to the hand, in hero pixels.
  offset: LogoPoint
  opacity: number
  scale: number
}
