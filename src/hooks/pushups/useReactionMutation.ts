import { useMutation, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import useErrorToast from '@/hooks/admin/useErrorToast'
import challengesQuery from '@/methods/pushups/queries/challengesQuery'
import reactionsQuery from '@/methods/pushups/queries/reactionsQuery'

export default function useReactionMutation() {
  const queryClient = useQueryClient()
  const onError = useErrorToast()

  return useMutation(
    orpc.pushups.reactions.set.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: reactionsQuery().queryKey
        })
      },
      onError: async (error) => {
        onError(error)
        await Promise.all([
          queryClient.invalidateQueries({
            queryKey: challengesQuery().queryKey
          }),
          queryClient.invalidateQueries({ queryKey: reactionsQuery().queryKey })
        ])
      }
    })
  )
}
