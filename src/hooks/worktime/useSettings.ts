import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import useErrorToast from '../admin/useErrorToast'
import useToast from '../admin/useToast'

// The server settings (rounding, report sender) with a save action.
export default function useSettings() {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const onError = useErrorToast()
  const settings = useQuery(orpc.worktime.settings.get.queryOptions())
  const update = useMutation(
    orpc.worktime.settings.update.mutationOptions({
      onSuccess: async (data) => {
        queryClient.setQueryData(orpc.worktime.settings.get.queryKey(), data)
        await queryClient.invalidateQueries({
          queryKey: orpc.worktime.settings.key()
        })
        notify({ tone: 'success', title: 'Einstellungen gespeichert' })
      },
      onError
    })
  )

  return { settings: settings.data, update }
}
