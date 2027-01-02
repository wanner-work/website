import { play } from '@anaarsonist/ruido'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import client from '@/api/client'
import orpc from '@/api/orpc'
import useErrorToast from '@/hooks/admin/useErrorToast'
import useToast from '@/hooks/admin/useToast'
import billQuery from '@/methods/invoices/queries/billQuery'
import billsQuery from '@/methods/invoices/queries/billsQuery'
import downloadFile from '@/methods/ui/downloadFile'
import type Bill from '@/types/invoices/Bill'

// Everything that changes an invoice, and its PDF. Writes put the result
// into the cache and wait for the list, so the next view is fresh already.
export default function useBillMutations() {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const onError = useErrorToast()

  const store = async (bill: Bill) => {
    queryClient.setQueryData(billQuery(bill.id).queryKey, bill)
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: billsQuery().queryKey }),
      // A client or project with an invoice can no longer be deleted.
      queryClient.invalidateQueries({ queryKey: orpc.clients.key() })
    ])
  }

  return {
    create: useMutation(
      orpc.invoices.bills.create.mutationOptions({ onSuccess: store, onError })
    ),
    update: useMutation(
      orpc.invoices.bills.update.mutationOptions({ onSuccess: store, onError })
    ),
    duplicate: useMutation(
      orpc.invoices.bills.duplicate.mutationOptions({
        onSuccess: store,
        onError
      })
    ),
    status: useMutation(
      orpc.invoices.bills.status.mutationOptions({ onSuccess: store, onError })
    ),
    remove: useMutation(
      orpc.invoices.bills.remove.mutationOptions({
        onSuccess: async () => {
          play('close')
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: billsQuery().queryKey }),
            queryClient.invalidateQueries({
              queryKey: orpc.clients.key()
            })
          ])
        },
        onError
      })
    ),
    pdf: useMutation({
      mutationFn: (id: string) => client.invoices.bills.pdf({ id }),
      onSuccess: (file) => {
        downloadFile(file)
        notify({
          tone: 'success',
          title: 'PDF erstellt',
          description: file.name
        })
      },
      onError
    })
  }
}
