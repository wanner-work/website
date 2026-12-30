import { play } from '@anaarsonist/ruido'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import changeDay from '@/methods/pushups/changeDay'
import challengeQuery from '@/methods/pushups/queries/challengeQuery'
import type ChallengeState from '@/types/pushups/ChallengeState'
import useErrorToast from '../admin/useErrorToast'

interface Snapshot {
  previous: ChallengeState | null | undefined
}

// Log and delete sets, confirm a day, start and end the challenge of the
// signed-in person. Sets and confirmations update the challenge
// optimistically (the result is certain) and roll back on error; every
// write puts the returned state into the cache and refreshes the list of
// everyone.
export default function usePushupMutations() {
  const queryClient = useQueryClient()
  const onError = useErrorToast()
  const key = challengeQuery().queryKey

  const apply = async (
    change: (state: ChallengeState) => ChallengeState
  ): Promise<Snapshot> => {
    await queryClient.cancelQueries({ queryKey: key })

    const previous = queryClient.getQueryData<ChallengeState | null>(key)

    if (previous) {
      queryClient.setQueryData(key, change(previous))
    }

    return { previous }
  }

  const settle = async (state: ChallengeState) => {
    queryClient.setQueryData(key, state)
    await queryClient.invalidateQueries({
      queryKey: orpc.pushups.challenge.list.key()
    })
  }

  const fail = (error: Error, context: Snapshot | undefined) => {
    if (context?.previous !== undefined) {
      queryClient.setQueryData(key, context.previous)
    }

    onError(error)
  }

  const add = useMutation(
    orpc.pushups.sets.add.mutationOptions({
      onMutate: (input) =>
        apply((state) => {
          const day = input.day ?? state.days.at(-1)?.day ?? ''

          return changeDay(state, day, input.count, [
            ...state.sets,
            {
              id: `pending-${Date.now()}`,
              day,
              count: input.count,
              createdAt: new Date()
            }
          ])
        }),
      onSuccess: settle,
      onError: (error, _input, context) => fail(error, context)
    })
  )

  const remove = useMutation(
    orpc.pushups.sets.remove.mutationOptions({
      onMutate: (input) =>
        apply((state) => {
          const set = state.sets.find((item) => item.id === input.id)

          return set
            ? changeDay(
                state,
                set.day,
                -set.count,
                state.sets.filter((item) => item.id !== set.id)
              )
            : state
        }),
      onSuccess: async (state) => {
        play('close')
        await settle(state)
      },
      onError: (error, _input, context) => fail(error, context)
    })
  )

  const confirm = useMutation(
    orpc.pushups.days.confirm.mutationOptions({
      onMutate: (input) =>
        apply((state) => {
          const day = state.days.find(
            (item) => item.day === (input.day ?? state.days.at(-1)?.day)
          )
          const rest = day ? day.target - day.done : 0

          return day && rest > 0
            ? changeDay(state, day.day, rest, [
                ...state.sets,
                {
                  id: `pending-${Date.now()}`,
                  day: day.day,
                  count: rest,
                  createdAt: new Date()
                }
              ])
            : state
        }),
      onSuccess: settle,
      onError: (error, _input, context) => fail(error, context)
    })
  )

  const start = useMutation(
    orpc.pushups.challenge.start.mutationOptions({
      onSuccess: async (state) => {
        play('toggle', { emphasis: 'strong' })
        await settle(state)
      },
      onError
    })
  )

  const end = useMutation(
    orpc.pushups.challenge.end.mutationOptions({
      onSuccess: settle,
      onError
    })
  )

  return { add, remove, confirm, start, end }
}
