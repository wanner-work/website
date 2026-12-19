import MOTION from '@/constants/MOTION'
import type CornerMove from '@/interfaces/brand/CornerMove'
import type CursorMove from '@/interfaces/brand/CursorMove'
import type LogoPoint from '@/interfaces/brand/LogoPoint'

// The order and timing in which the cursor of the hero tidies up moved
// corners: the one moved furthest first, then always the one nearest to
// where the cursor is. Long ways take longer, but all of it is sped up (to
// half the pace at most) to stay within MOTION.tidy.budget. Given where the
// cursor already is, it starts from there.
export default function getTidyMoves(
  corners: CornerMove[],
  from: LogoPoint | null = null
): CursorMove[] {
  const { cursor, tidy } = MOTION
  const length = (from: LogoPoint, to: LogoPoint) =>
    Math.hypot(to.x - from.x, to.y - from.y)
  const time = (pace: typeof tidy.drag, distance: number) =>
    Math.min(pace.max, pace.base + pace.unit * distance)
  const left = [...corners]
  const moves: CursorMove[] = []
  let at = from

  while (left.length > 0) {
    const here: LogoPoint | null = at
    const score = (corner: CornerMove): number =>
      here ? -length(here, corner.from) : length(corner.from, corner.to)
    const best = left.reduce(
      (found, corner, index) =>
        score(corner) > score(left[found]) ? index : found,
      0
    )
    const [corner] = left.splice(best, 1)

    moves.push({
      ...corner,
      duration: time(tidy.drag, length(corner.from, corner.to)),
      shift: here ? time(tidy.shift, length(here, corner.from)) : 0
    })
    at = corner.to
  }

  const fixed =
    (from ? 0 : cursor.approach) +
    cursor.leave +
    moves.length * (cursor.press + cursor.hold)
  const variable = moves.reduce(
    (sum, move) => sum + move.duration + move.shift,
    0
  )
  const pace =
    variable > 0
      ? Math.min(1, Math.max(0.5, (tidy.budget - fixed) / variable))
      : 1

  return moves.map((move) => ({
    ...move,
    duration: Math.round(move.duration * pace),
    shift: Math.round(move.shift * pace)
  }))
}
