import { useQuery } from '@tanstack/react-query'
import DurationFigure from '@/components/admin/figure/DurationFigure'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import useSessionUser from '@/hooks/auth/useSessionUser'
import useNow from '@/hooks/worktime/useNow'
import useTimer from '@/hooks/worktime/useTimer'
import formatClock from '@/methods/worktime/format/formatClock'
import getWeekInput from '@/methods/worktime/queries/getWeekInput'
import summaryQuery from '@/methods/worktime/queries/summaryQuery'

// The cover of Worktime on the apps page: your hours of this week as a figure,
// the projects behind them and the running timer, live.
export default function WorktimePreview() {
  const { running, elapsed } = useTimer()
  const user = useSessionUser()
  const now = useNow(Boolean(running), 30_000)
  const summary = useQuery({
    ...summaryQuery(getWeekInput(user ? [user.id] : undefined, now), {
      refetchInterval: running ? 60_000 : false
    }),
    enabled: Boolean(user)
  })
  const projects = summary.data?.projects.slice(0, 4) ?? []

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-meta md:p-5">
      <div className="flex justify-between gap-4">
        <span>
          Fig. 1 <span className="text-muted">Hours this week</span>
        </span>
        <span className="text-muted tabular-nums">
          {running ? `Running ${formatClock(elapsed)}` : 'Idle'}
        </span>
      </div>
      <span className="font-sans font-medium">
        <DurationFigure
          seconds={summary.data?.seconds ?? 0}
          size="responsive"
        />
      </span>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-muted">
        {projects.length > 0 ? (
          projects.map((project) => (
            <li key={project.id} className="flex items-center gap-1.5">
              <ProjectDot color={project.color} />
              {project.name}
            </li>
          ))
        ) : (
          <li>No entries this week</li>
        )}
      </ul>
    </div>
  )
}
