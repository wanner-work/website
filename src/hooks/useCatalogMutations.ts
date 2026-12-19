import { play } from '@anaarsonist/ruido'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import useErrorToast from './useErrorToast'
import useToast from './useToast'

// Create, update, archive and delete for clients and projects, with sounds,
// toasts and a refresh of all data.
export default function useCatalogMutations() {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const onError = useErrorToast()

  const done = (title: string) => async () => {
    await queryClient.invalidateQueries()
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
          await queryClient.invalidateQueries()
        },
        onError
      })
    ),
    createProject: useMutation(
      orpc.projects.create.mutationOptions({
        onSuccess: done('Projekt angelegt'),
        onError
      })
    ),
    updateProject: useMutation(
      orpc.projects.update.mutationOptions({
        onSuccess: done('Projekt gespeichert'),
        onError
      })
    ),
    removeProject: useMutation(
      orpc.projects.remove.mutationOptions({
        onSuccess: async () => {
          play('close')
          await queryClient.invalidateQueries()
        },
        onError
      })
    )
  }
}
