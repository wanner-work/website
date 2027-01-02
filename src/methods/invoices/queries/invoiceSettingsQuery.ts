import orpc from '@/api/orpc'

// Options for `invoices.settings.get`: the sender, IBAN and payment period.
export default function invoiceSettingsQuery() {
  return orpc.invoices.settings.get.queryOptions({ staleTime: 300_000 })
}
