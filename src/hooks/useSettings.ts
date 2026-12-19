import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import useErrorToast from './useErrorToast'
import useToast from './useToast'

// The server settings (rounding, report sender) with a save action.
export default function useSettings() {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const onError = useErrorToast()
  const settings = useQuery(orpc.settings.get.queryOptions())
  const update = useMutation(
    orpc.settings.update.mutationOptions({
      onSuccess: async (data) => {
        queryClient.setQueryData(orpc.settings.get.queryKey(), data)
        await queryClient.invalidateQueries({
          queryKey: orpc.settings.key()
        })
        notify({ tone: 'success', title: 'Einstellungen gespeichert' })
      },
      onError
    })
  )

  return { settings: settings.data, update }
}
