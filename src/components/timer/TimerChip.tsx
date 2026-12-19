import { Square } from 'lucide-react'
import ProjectDot from '@/components/ui/ProjectDot'
import useTimer from '@/hooks/useTimer'
import formatClock from '@/methods/format/formatClock'

// The running timer in the top bar, visible on every page.
export default function TimerChip() {
  const { running, elapsed, stop } = useTimer()

  if (!running) {
    return null
  }

  return (
    <div className="flex animate-rise items-center gap-3 rounded-full border border-line bg-raised py-1 pr-1 pl-4">
      <span className="size-2 animate-pulse-dot rounded-full bg-accent" />
      <span className="hidden min-w-0 items-center gap-2 text-sm md:flex">
        <ProjectDot color={running.project.color} />
        <span className="max-w-40 truncate">{running.project.name}</span>
      </span>
      <span className="font-mono text-sm tabular-nums">
        {formatClock(elapsed)}
      </span>
      <button
        type="button"
        aria-label="Timer stoppen"
        data-ruido="tap"
        disabled={stop.isPending}
        onClick={() => stop.mutate(undefined)}
        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-inverse text-inverse-foreground transition hover:opacity-90 [&_svg]:size-3.5"
      >
        <Square fill="currentColor" />
      </button>
    </div>
  )
}
