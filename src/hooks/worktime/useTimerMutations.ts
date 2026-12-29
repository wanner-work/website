import { play } from '@anaarsonist/ruido'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'
import invalidateTimeQueries from '@/methods/worktime/queries/invalidateTimeQueries'
import timerQuery from '@/methods/worktime/queries/timerQuery'
import type EntryItem from '@/types/worktime/EntryItem'
import type ProjectItem from '@/types/worktime/ProjectItem'
import useErrorToast from '../admin/useErrorToast'
import useToast from '../admin/useToast'
import useSaveFeedback from './useSaveFeedback'

interface CachedSession {
  user: { id: string; name: string }
}

interface TimerContext {
  previous: EntryItem | null | undefined
}

// Start, stop, edit and discard the running timer. The timer query is updated
// optimistically and rolled back on error; entries, reports and project counts
// are refreshed before the mutation settles.
export default function useTimerMutations() {
  const queryClient = useQueryClient()
  const feedback = useSaveFeedback()
  const onError = useErrorToast()
  const { notify } = useToast()
  const timerKey = timerQuery().queryKey

  const rollback = (context: TimerContext | undefined) => {
    if (!context) {
      return
    }

    if (context.previous !== undefined) {
      queryClient.setQueryData(timerKey, context.previous)
    } else {
      void queryClient.invalidateQueries({ queryKey: timerKey })
    }
  }

  const start = useMutation(
    orpc.worktime.timer.start.mutationOptions({
      onMutate: async (input) => {
        await queryClient.cancelQueries({ queryKey: timerKey })
        const previous = queryClient.getQueryData<EntryItem | null>(timerKey)
        const session = queryClient.getQueryData<CachedSession | null>(
          AUTH_QUERIES.session
        )
        const project = queryClient
          .getQueriesData<ProjectItem[]>({
            queryKey: orpc.worktime.projects.key()
          })
          .flatMap(([, projects]) => projects ?? [])
          .find((item) => item.id === input.projectId)

        if (project && session?.user) {
          const startedAt = input.startedAt ?? new Date()
          const provisional: EntryItem = {
            id: `pending-${startedAt.getTime()}`,
            description: input.description ?? '',
            startedAt,
            endedAt: null,
            seconds: 0,
            project: {
              id: project.id,
              name: project.name,
              color: project.color
            },
            client: project.client,
            user: { id: session.user.id, name: session.user.name }
          }

          queryClient.setQueryData(timerKey, provisional)
        }

        return { previous }
      },
      onSuccess: async (result) => {
        queryClient.setQueryData(timerKey, result.running)
        play('toggle', { emphasis: 'strong' })
        await invalidateTimeQueries(queryClient)
        feedback(result.stopped, 'Vorheriger Timer gespeichert')
      },
      onError: (error, _input, context) => {
        rollback(context)
        onError(error)
      }
    })
  )

  const stop = useMutation(
    orpc.worktime.timer.stop.mutationOptions({
      onMutate: async () => {
        await queryClient.cancelQueries({ queryKey: timerKey })
        const previous = queryClient.getQueryData<EntryItem | null>(timerKey)

        queryClient.setQueryData(timerKey, null)

        return { previous }
      },
      onSuccess: async (result) => {
        queryClient.setQueryData(timerKey, null)
        await invalidateTimeQueries(queryClient)
        feedback(result, 'Zeit gespeichert')
      },
      onError: (error, _input, context) => {
        rollback(context)
        onError(error)
      }
    })
  )

  const update = useMutation(
    orpc.worktime.timer.update.mutationOptions({
      onSuccess: async (running) => {
        queryClient.setQueryData(timerKey, running)
        await invalidateTimeQueries(queryClient)
      },
      onError
    })
  )

  const discard = useMutation(
    orpc.worktime.timer.discard.mutationOptions({
      onMutate: async () => {
        await queryClient.cancelQueries({ queryKey: timerKey })
        const previous = queryClient.getQueryData<EntryItem | null>(timerKey)

        queryClient.setQueryData(timerKey, null)

        return { previous }
      },
      onSuccess: async () => {
        queryClient.setQueryData(timerKey, null)
        await invalidateTimeQueries(queryClient)
        notify({ tone: 'info', title: 'Timer verworfen' })
      },
      onError: (error, _input, context) => {
        rollback(context)
        onError(error)
      }
    })
  )

  return { start, stop, update, discard }
}
