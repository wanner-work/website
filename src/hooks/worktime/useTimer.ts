import { useQuery } from '@tanstack/react-query'
import timerQuery from '@/methods/worktime/queries/timerQuery'
import useNow from './useNow'
import useTimerMutations from './useTimerMutations'

// The running timer with a ticking elapsed time and start/stop actions.
export default function useTimer() {
  const current = useQuery(timerQuery())
  const running = current.data ?? null
  const now = useNow(Boolean(running))
  const { start, stop, update, discard } = useTimerMutations()

  return {
    running,
    loading: current.isPending,
    elapsed: running
      ? Math.max(0, Math.floor((now - running.startedAt.getTime()) / 1000))
      : 0,
    start,
    stop,
    update,
    discard
  }
}
