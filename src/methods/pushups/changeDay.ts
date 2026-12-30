import type ChallengeState from '@/types/pushups/ChallengeState'

// The state after `delta` push-ups more (or fewer) on one day, with the sets
// that are shown then: the optimistic update of a set or a confirmation.
export default function changeDay(
  state: ChallengeState,
  day: string,
  delta: number,
  sets: ChallengeState['sets']
): ChallengeState {
  const days = state.days.map((item) => {
    if (item.day !== day) {
      return item
    }

    const done = Math.max(0, item.done + delta)

    return { ...item, done, complete: done >= item.target }
  })

  return {
    ...state,
    days,
    sets,
    total: Math.max(0, state.total + delta),
    daysDone: days.filter((item) => item.complete).length
  }
}
