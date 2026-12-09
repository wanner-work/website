import type CursorPhase from '@/types/CursorPhase'

// The steps of the intro of the home hero: the drawing comes in, rests, then
// a cursor drags the deformed corner home (see CursorPhase).
type IntroPhase = 'reveal' | 'rest' | CursorPhase

export type { IntroPhase as default }
