import { play } from '@anaarsonist/ruido'
import { useMutation, useQuery } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import useErrorToast from './useErrorToast'
import useNow from './useNow'
import useSaveFeedback from './useSaveFeedback'
import useToast from './useToast'

// The running timer with a ticking elapsed time and start/stop actions.
export default function useTimer() {
  const current = useQuery(
    orpc.timer.current.queryOptions({ refetchInterval: 30_000 })
  )
  const running = current.data ?? null
  const now = useNow(Boolean(running))
  const feedback = useSaveFeedback()
  const onError = useErrorToast()
  const { notify } = useToast()

  const start = useMutation(
    orpc.timer.start.mutationOptions({
      onSuccess: async (result) => {
        play('toggle', { emphasis: 'strong' })
        await feedback(result.stopped, 'Vorheriger Timer gespeichert')
      },
      onError
    })
  )
  const stop = useMutation(
    orpc.timer.stop.mutationOptions({
      onSuccess: (result) => feedback(result, 'Zeit gespeichert'),
      onError
    })
  )
  const update = useMutation(
    orpc.timer.update.mutationOptions({
      onSuccess: () => feedback(null, ''),
      onError
    })
  )

  const discard = useMutation(
    orpc.timer.discard.mutationOptions({
      onSuccess: async () => {
        await feedback(null, '')
        notify({ tone: 'info', title: 'Timer verworfen' })
      },
      onError
    })
  )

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
