import { Check, LoaderCircle } from 'lucide-react'
import cn from '@/methods/ui/cn'

interface Props {
  // 'pending' spins while a save runs, 'saved' shows a check for a moment.
  state?: 'pending' | 'saved'
}

// The quiet save state next to a field or control. It always takes the same
// square slot, so showing or hiding it never moves anything.
export default function SavedMark({ state }: Props) {
  return (
    <span className="relative inline-flex size-4 shrink-0 items-center justify-center text-muted">
      <LoaderCircle
        aria-hidden="true"
        className={cn(
          'absolute size-3.5 animate-spin transition-opacity duration-200 motion-reduce:animate-none',
          state === 'pending' ? 'opacity-100' : 'opacity-0'
        )}
      />
      <Check
        aria-hidden="true"
        className={cn(
          'absolute size-3.5 transition-opacity duration-200',
          state === 'saved' ? 'opacity-100' : 'opacity-0'
        )}
      />
      <span role="status" className="sr-only">
        {state === 'pending'
          ? 'Wird gespeichert …'
          : state === 'saved'
            ? 'Gespeichert'
            : ''}
      </span>
    </span>
  )
}
