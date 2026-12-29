import { useRouterState } from '@tanstack/react-router'
import { Square } from 'lucide-react'
import ClockFigure from '@/components/admin/figure/ClockFigure'
import Button from '@/components/admin/ui/Button'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import useTimer from '@/hooks/worktime/useTimer'

// The running timer in the top bar, visible on every page: quiet, without a
// frame, so the header stays calm.
export default function TimerChip() {
  const { running, elapsed, stop } = useTimer()
  const pathname = useRouterState({
    select: (state) => state.location.pathname
  })

  // On the dashboard the timer bar shows the running timer; one fact once.
  if (
    !running ||
    pathname === '/admin/worktime' ||
    pathname === '/admin/worktime/'
  ) {
    return null
  }

  return (
    <div className="flex animate-enter items-center gap-2">
      <span className="hidden min-w-0 items-center gap-1.5 text-sm md:flex">
        <ProjectDot color={running.project.color} />
        <span className="max-w-40 truncate">{running.project.name}</span>
      </span>
      <ClockFigure seconds={elapsed} size="body" />
      <Tooltip content="Timer stoppen">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Timer stoppen"
          disabled={stop.isPending}
          onClick={() => stop.mutate(undefined)}
        >
          <Square fill="currentColor" />
        </Button>
      </Tooltip>
    </div>
  )
}
