import { useQueryClient, type QueryClient } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'

interface Options {
  enabled: boolean
  offset: number
  signature: string
  prefetch: (queryClient: QueryClient, offset: number) => void
}

// Prefetches the periods before and after the current one once the current
// one has loaded, so stepping through periods is instant. Prefetched queries
// are marked as background and never move the loading bar.
export default function usePeriodPrefetch({
  enabled,
  offset,
  signature,
  prefetch
}: Options) {
  const queryClient = useQueryClient()
  const latest = useRef(prefetch)

  useEffect(() => {
    latest.current = prefetch
  })

  useEffect(() => {
    if (!enabled) {
      return
    }

    latest.current(queryClient, offset - 1)
    latest.current(queryClient, offset + 1)
  }, [enabled, offset, signature, queryClient])
}
