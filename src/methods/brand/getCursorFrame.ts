import MOTION from '@/constants/MOTION'
import type CursorFrame from '@/interfaces/brand/CursorFrame'
import type CursorMove from '@/interfaces/brand/CursorMove'
import type LogoPoint from '@/interfaces/brand/LogoPoint'
import easeCurve from '@/methods/motion/easeCurve'
import type CursorPhase from '@/types/CursorPhase'

// Where the tip of the cursor comes from, rests on and leaves to, relative
// to the corner in hero pixels.
const away = { x: 72, y: 108 }
const rest = { x: 6, y: 6 }
const exit = { x: 36, y: 58 }

// The cursor of the home hero at a time after it started, in milliseconds,
// as it drags the corners of the moves home one after another: where it is
// and how far the corner it holds has come.
export default function getCursorFrame(
  elapsed: number,
  moves: CursorMove[]
): CursorFrame {
  const glide = (progress: number) => easeCurve(MOTION.glide, progress)
  const mix = (from: LogoPoint, to: LogoPoint, amount: number) => ({
    x: from.x + (to.x - from.x) * amount,
    y: from.y + (to.y - from.y) * amount
  })
  const { approach, press, hold, leave } = MOTION.cursor
  const last = moves.length - 1
  let start = 0

  for (const [index, move] of moves.entries()) {
    const previous = moves[index - 1]
    const since = start
    const steps: [CursorPhase, number][] = [
      previous ? ['shift', move.shift] : ['approach', approach],
      ['press', press],
      ['drag', move.duration],
      ['hold', hold]
    ]

    for (const [phase, duration] of steps) {
      if (elapsed < start + duration) {
        const progress = Math.max(0, (elapsed - start) / duration)

        switch (phase) {
          case 'approach': {
            return {
              phase,
              move: index,
              since,
              hand: move.from,
              travel: 0,
              held: false,
              offset: mix(away, rest, glide(progress)),
              opacity: glide(Math.min(1, progress * 1.6)),
              scale: 1
            }
          }
          case 'shift': {
            return {
              phase,
              move: index,
              since,
              hand: mix(previous.to, move.from, glide(progress)),
              travel: 0,
              held: false,
              offset: rest,
              opacity: 1,
              scale: 0.9 + 0.1 * glide(Math.min(1, progress * 2.5))
            }
          }
          case 'press': {
            return {
              phase,
              move: index,
              since,
              hand: move.from,
              travel: 0,
              held: progress >= 0.4,
              offset: rest,
              opacity: 1,
              scale: 1 - 0.1 * glide(progress)
            }
          }
          case 'drag': {
            const travel = easeCurve(MOTION.snap, progress)
            const { from, to } = move
            const distance = Math.hypot(to.x - from.x, to.y - from.y) || 1
            const u = {
              x: (to.x - from.x) / distance,
              y: (to.y - from.y) / distance
            }
            // The hand goes straight onto the origin, on a slight arc.
            const bow = Math.sin(Math.PI * travel) * distance * 0.05

            return {
              phase,
              move: index,
              since,
              hand: {
                x: from.x + (to.x - from.x) * travel - u.y * bow,
                y: from.y + (to.y - from.y) * travel + u.x * bow
              },
              travel,
              held: true,
              offset: rest,
              opacity: 1,
              scale: 0.9
            }
          }
          default: {
            return {
              phase,
              move: index,
              since,
              hand: move.to,
              travel: 1,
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
  }

  if (elapsed < start + leave) {
    const progress = Math.max(0, (elapsed - start) / leave)

    return {
      phase: 'leave',
      move: last,
      since: start,
      hand: moves[last].to,
      travel: 1,
      held: false,
      offset: mix(rest, exit, glide(progress)),
      opacity: 1 - glide(progress),
      scale: 0.9 + 0.1 * glide(Math.min(1, progress * 2.5))
    }
  }

  return {
    phase: 'done',
    move: last,
    since: start,
    hand: moves[last].to,
    travel: 1,
    held: false,
    offset: exit,
    opacity: 0,
    scale: 1
  }
}
