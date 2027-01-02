import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import useErrorToast from '@/hooks/admin/useErrorToast'
import invoiceSettingsQuery from '@/methods/invoices/queries/invoiceSettingsQuery'

// The sender and payment period. A save shows its state beside the field, so
// it never pops a toast.
export default function useInvoiceSettings() {
  const queryClient = useQueryClient()
  const onError = useErrorToast()
  const query = useQuery(invoiceSettingsQuery())
  const update = useMutation(
    orpc.invoices.settings.update.mutationOptions({
      onSuccess: (settings) => {
        queryClient.setQueryData(invoiceSettingsQuery().queryKey, settings)
      },
      onError
    })
  )

  return { settings: query.data, update }
}
