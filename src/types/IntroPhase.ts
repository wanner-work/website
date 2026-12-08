// The steps of the intro of the home hero: the drawing comes in, rests, then
// a cursor comes in, presses the deformed corner, drags it home, lets it
// settle, holds it and leaves.
type IntroPhase =
  | 'reveal'
  | 'rest'
  | 'approach'
  | 'press'
  | 'drag'
  | 'settle'
  | 'hold'
  | 'leave'
  | 'done'

export type { IntroPhase as default }
