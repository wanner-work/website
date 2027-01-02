import { play } from '@anaarsonist/ruido'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import invalidateCatalogQueries from '@/methods/clients/queries/invalidateCatalogQueries'
import useErrorToast from '../admin/useErrorToast'
import useToast from '../admin/useToast'

// Create, update, archive and delete for clients and projects, with sounds,
// toasts and a refresh of everything that shows them.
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
      orpc.clients.create.mutationOptions({
        onSuccess: done('Kunde angelegt'),
        onError
      })
    ),
    updateClient: useMutation(
      orpc.clients.update.mutationOptions({
        onSuccess: done('Kunde gespeichert'),
        onError
      })
    ),
    removeClient: useMutation(
      orpc.clients.remove.mutationOptions({
        onSuccess: async () => {
          play('close')
          await invalidateCatalogQueries(queryClient)
        },
        onError
      })
    ),
    createProject: useMutation(
      orpc.clients.projects.create.mutationOptions({
        onSuccess: done('Projekt angelegt'),
        onError
      })
    ),
    updateProject: useMutation(
      orpc.clients.projects.update.mutationOptions({
        onSuccess: done('Projekt gespeichert'),
        onError
      })
    ),
    removeProject: useMutation(
      orpc.clients.projects.remove.mutationOptions({
        onSuccess: async () => {
          play('close')
          await invalidateCatalogQueries(queryClient)
        },
        onError
      })
    )
  }
}
