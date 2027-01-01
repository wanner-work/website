import { useMutation, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import useToast from '@/hooks/admin/useToast'

export default function useAccessMutation() {
  const queryClient = useQueryClient()
  const { notify } = useToast()

  return useMutation(
    orpc.users.grant.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: orpc.users.key() })
      },
      onError: () => {
        notify({
          tone: 'error',
          title: 'Access could not be saved. Try again.'
        })
      }
    })
  )
}
