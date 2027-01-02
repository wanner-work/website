import orpc from '@/api/orpc'

// Options for `invoices.bills.get`: one invoice.
export default function billQuery(id: string) {
  return orpc.invoices.bills.get.queryOptions({
    input: { id },
    staleTime: 30_000
  })
}
