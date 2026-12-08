import type LogoPoint from '@/interfaces/brand/LogoPoint'
import type IntroPhase from '@/types/IntroPhase'

// One frame of the intro of the home hero, see getIntroFrame.
export default interface IntroFrame {
  phase: IntroPhase
  // Way of the corner from its deformed position past its origin, 0 to 1.
  travel: number
  // Way back from past the origin onto it, 0 to 1.
  back: number
  // Whether the cursor holds the corner.
  held: boolean
  // Tip of the cursor relative to the corner, in hero pixels.
  offset: LogoPoint
  opacity: number
  scale: number
}
