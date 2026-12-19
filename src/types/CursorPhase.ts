// The steps of a cursor that drags corners of the logo home (the intro and
// the tidy-up of the home hero): it comes in, presses a corner, drags it
// home and holds it, shifts to the next corner if there is one, and leaves.
type CursorPhase =
  | 'approach'
  | 'press'
  | 'drag'
  | 'hold'
  | 'shift'
  | 'leave'
  | 'done'

export type { CursorPhase as default }
