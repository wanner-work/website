import orpc from '@/api/orpc'

// Options for `invoices.bills.list`: every invoice, newest first.
export default function billsQuery() {
  return orpc.invoices.bills.list.queryOptions({
    input: {},
    staleTime: 30_000
  })
}
