import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import settingsQuery from '@/methods/worktime/queries/settingsQuery'
import useErrorToast from '../admin/useErrorToast'

// The server settings (rounding, report sender) with an optimistic save.
// Feedback is shown quietly next to the field by the caller, so a save never
// pops a toast.
export default function useSettings() {
  const queryClient = useQueryClient()
  const onError = useErrorToast()
  const query = useQuery(settingsQuery())
  const key = settingsQuery().queryKey
  const update = useMutation(
    orpc.worktime.settings.update.mutationOptions({
      onMutate: async (patch) => {
        await queryClient.cancelQueries({ queryKey: key })
        const previous = queryClient.getQueryData(key)

        if (previous) {
          queryClient.setQueryData(key, { ...previous, ...patch })
        }

        return { previous }
      },
      onSuccess: (data) => {
        queryClient.setQueryData(key, data)
      },
      onError: (error, _patch, context) => {
        if (context?.previous) {
          queryClient.setQueryData(key, context.previous)
        }

        onError(error)
      }
    })
  )

  return { settings: query.data, update, pending: query.isPending }
}
