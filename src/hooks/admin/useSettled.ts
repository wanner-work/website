import type { UseQueryResult } from '@tanstack/react-query'
import { useState } from 'react'

interface Snapshot<TData, TParams> {
  data: TData
  params: TParams
  key: string
}

interface Settled<TData, TParams> {
  data: TData | undefined
  params: TParams
  pending: boolean
  stale: boolean
}

// Keeps data and the view parameters that produced it together. While a new
// query key loads with `placeholderData: keepPreviousData`, it returns the
// previous data with the previous params and marks it stale, so labels, axes
// and data never mismatch. On the first load `data` is undefined and
// `pending` is true.
//
// const settled = useSettled(summary, { kind, range })
// <BarChart
//   series={settled.data?.series ?? []}
//   tick={RANGES[settled.params.kind].tick}
// />
// <div className={settled.stale ? 'opacity-60' : undefined}>…</div>
export default function useSettled<TData, TParams>(
  query: Pick<
    UseQueryResult<TData, Error>,
    'data' | 'isPending' | 'isPlaceholderData'
  >,
  params: TParams
): Settled<TData, TParams> {
  const paramsKey = JSON.stringify(params)
  const [snapshot, setSnapshot] = useState<Snapshot<TData, TParams> | null>(
    null
  )

  if (
    !query.isPlaceholderData &&
    query.data !== undefined &&
    (snapshot === null ||
      snapshot.data !== query.data ||
      snapshot.key !== paramsKey)
  ) {
    setSnapshot({ data: query.data, params, key: paramsKey })
  }

  if (query.isPlaceholderData) {
    if (snapshot === null) {
      return { data: undefined, params, pending: true, stale: true }
    }

    return {
      data: snapshot.data,
      params: snapshot.params,
      pending: false,
      stale: true
    }
  }

  return {
    data: query.data,
    params,
    pending: query.data === undefined && query.isPending,
    stale: false
  }
}
