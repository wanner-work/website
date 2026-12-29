import { play } from '@anaarsonist/ruido'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import invalidateEntryQueries from '@/methods/worktime/queries/invalidateEntryQueries'
import useErrorToast from '../admin/useErrorToast'
import useSaveFeedback from './useSaveFeedback'

// Create, update and delete finished entries. Refreshes the affected worktime
// queries and reports split, rounding and overlap feedback before settling.
export default function useEntryMutations() {
  const queryClient = useQueryClient()
  const feedback = useSaveFeedback()
  const onError = useErrorToast()

  return {
    create: useMutation(
      orpc.worktime.entries.create.mutationOptions({
        onSuccess: async (saved) => {
          await invalidateEntryQueries(queryClient)
          feedback(saved, 'Zeit nachgetragen')
        },
        onError
      })
    ),
    update: useMutation(
      orpc.worktime.entries.update.mutationOptions({
        onSuccess: async (saved) => {
          await invalidateEntryQueries(queryClient)
          feedback(saved, 'Eintrag gespeichert')
        },
        onError
      })
    ),
    remove: useMutation(
      orpc.worktime.entries.remove.mutationOptions({
        onSuccess: async () => {
          play('close')
          await invalidateEntryQueries(queryClient)
        },
        onError
      })
    )
  }
}
