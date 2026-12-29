import { useIsFetching, useIsMutating } from '@tanstack/react-query'
import { useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import usePrefersReducedMotion from '@/hooks/motion/usePrefersReducedMotion'
import cn from '@/methods/ui/cn'

type Phase = 'idle' | 'active' | 'finishing'

const delay = 120
const fade = 200
const tick = 200

// A 2px line over the bottom hairline of the admin header. It appears only
// when a first load, a mutation or a navigation takes longer than 120ms,
// trickles towards 90%, then fills to 100% and fades out. Background
// queries (prefetch, polling) are marked with `meta.background` and ignored.
export default function LoadingBar() {
  const fetching = useIsFetching({
    predicate: (query) =>
      query.state.data === undefined && query.meta?.background !== true
  })
  const mutating = useIsMutating()
  const navigating = useRouterState({
    select: (state) => state.status === 'pending'
  })
  const busy = fetching > 0 || mutating > 0 || navigating
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState<Phase>('idle')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (busy) {
      if (phase === 'active') {
        return
      }

      const timer = window.setTimeout(
        () => {
          setProgress(0.08)
          setPhase('active')
        },
        phase === 'finishing' ? 0 : delay
      )

      return () => window.clearTimeout(timer)
    }

    if (phase === 'active') {
      const timer = window.setTimeout(() => {
        setProgress(1)
        setPhase('finishing')
      }, 0)

      return () => window.clearTimeout(timer)
    }
  }, [busy, phase])

  useEffect(() => {
    if (phase !== 'finishing') {
      return
    }

    const timer = window.setTimeout(() => {
      setPhase('idle')
      setProgress(0)
    }, fade)

    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'active' || !busy || reduced) {
      return
    }

    const timer = window.setInterval(() => {
      setProgress((current) => current + (0.9 - current) * 0.12)
    }, tick)

    return () => window.clearInterval(timer)
  }, [phase, busy, reduced])

  return (
    <>
      <div
        role="progressbar"
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 -bottom-px h-0.5 overflow-hidden transition-opacity duration-200 ease-out motion-reduce:transition-none',
          phase === 'idle' ? 'opacity-0' : 'opacity-100'
        )}
      >
        <div
          className="progress-bar h-full origin-left bg-foreground transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{ '--progress': progress }}
        />
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {busy ? 'Wird geladen …' : ''}
      </span>
    </>
  )
}
