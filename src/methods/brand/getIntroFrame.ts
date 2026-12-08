import MOTION from '@/constants/MOTION'
import type IntroFrame from '@/interfaces/brand/IntroFrame'
import type LogoPoint from '@/interfaces/brand/LogoPoint'
import easeCurve from '@/methods/motion/easeCurve'
import type IntroPhase from '@/types/IntroPhase'

// Length of each step in milliseconds, in order.
const steps: [IntroPhase, number][] = [
  ['approach', 500],
  ['press', 140],
  ['drag', 940],
  ['settle', 220],
  ['hold', 160],
  ['leave', 400]
]
// Where the tip of the cursor comes from, rests on and leaves to, relative
// to the corner in hero pixels.
const away = { x: 72, y: 108 }
const rest = { x: 6, y: 6 }
const exit = { x: 36, y: 58 }

// The intro of the home hero at a time after the cursor started, in
// milliseconds: where the cursor is and how far the corner has come.
export default function getIntroFrame(elapsed: number): IntroFrame {
  const glide = (progress: number) => easeCurve(MOTION.glide, progress)
  const mix = (from: LogoPoint, to: LogoPoint, amount: number) => ({
    x: from.x + (to.x - from.x) * amount,
    y: from.y + (to.y - from.y) * amount
  })
  let start = 0

  for (const [phase, duration] of steps) {
    if (elapsed < start + duration) {
      const progress = Math.max(0, (elapsed - start) / duration)

      switch (phase) {
        case 'approach': {
          return {
            phase,
            travel: 0,
            back: 0,
            held: false,
            offset: mix(away, rest, glide(progress)),
            opacity: glide(Math.min(1, progress * 1.6)),
            scale: 1
          }
        }
        case 'press': {
          return {
            phase,
            travel: 0,
            back: 0,
            held: progress >= 0.4,
            offset: rest,
            opacity: 1,
            scale: 1 - 0.1 * glide(progress)
          }
        }
        case 'drag': {
          return {
            phase,
            travel: easeCurve(MOTION.snap, progress),
            back: 0,
            held: true,
            offset: rest,
            opacity: 1,
            scale: 0.9
          }
        }
        case 'leave': {
          return {
            phase,
            travel: 1,
            back: 1,
            held: false,
            offset: mix(rest, exit, glide(progress)),
            opacity: 1 - glide(progress),
            scale: 0.9 + 0.1 * glide(Math.min(1, progress * 2.5))
          }
        }
        default: {
          return {
            phase,
            travel: 1,
            back: phase === 'settle' ? glide(progress) : 1,
            held: true,
            offset: rest,
            opacity: 1,
            scale: 0.9
          }
        }
      }
    }

    start += duration
  }

  return {
    phase: 'done',
    travel: 1,
    back: 1,
    held: false,
    offset: exit,
    opacity: 0,
    scale: 1
  }
}
