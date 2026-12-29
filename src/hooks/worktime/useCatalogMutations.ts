import { play } from '@anaarsonist/ruido'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import invalidateCatalogQueries from '@/methods/worktime/queries/invalidateCatalogQueries'
import useErrorToast from '../admin/useErrorToast'
import useToast from '../admin/useToast'

// Create, update, archive and delete for clients and projects, with sounds,
// toasts and a refresh of the affected worktime data.
export default function useCatalogMutations() {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const onError = useErrorToast()

  const done = (title: string) => async () => {
    await invalidateCatalogQueries(queryClient)
    notify({ tone: 'success', title })
  }

  return {
    createClient: useMutation(
      orpc.worktime.clients.create.mutationOptions({
        onSuccess: done('Kunde angelegt'),
        onError
      })
    ),
    updateClient: useMutation(
      orpc.worktime.clients.update.mutationOptions({
        onSuccess: done('Kunde gespeichert'),
        onError
      })
    ),
    removeClient: useMutation(
      orpc.worktime.clients.remove.mutationOptions({
        onSuccess: async () => {
          play('close')
          await invalidateCatalogQueries(queryClient)
        },
        onError
      })
    ),
    createProject: useMutation(
      orpc.worktime.projects.create.mutationOptions({
        onSuccess: done('Projekt angelegt'),
        onError
      })
    ),
    updateProject: useMutation(
      orpc.worktime.projects.update.mutationOptions({
        onSuccess: done('Projekt gespeichert'),
        onError
      })
    ),
    removeProject: useMutation(
      orpc.worktime.projects.remove.mutationOptions({
        onSuccess: async () => {
          play('close')
          await invalidateCatalogQueries(queryClient)
        },
        onError
      })
    )
  }
}
