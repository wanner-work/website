import { useQuery } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import ProjectDot from '@/components/worktime/ui/ProjectDot'
import useSessionUser from '@/hooks/auth/useSessionUser'
import useNow from '@/hooks/worktime/useNow'
import useTimer from '@/hooks/worktime/useTimer'
import formatClock from '@/methods/worktime/format/formatClock'
import formatDuration from '@/methods/worktime/format/formatDuration'
import getRange from '@/methods/worktime/time/getRange'

// The cover of Worktime on the apps page: your hours of this week as a figure,
// the projects behind them and the running timer, live.
export default function WorktimePreview() {
  const { running, elapsed } = useTimer()
  const user = useSessionUser()
  const now = useNow(Boolean(running), 30_000)
  const week = getRange('week', now)
  const summary = useQuery(
    orpc.worktime.reports.summary.queryOptions({
      input: {
        from: week.from,
        to: week.to,
        userIds: user ? [user.id] : undefined
      },
      enabled: Boolean(user),
      refetchInterval: running ? 60_000 : false
    })
  )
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
      <p className="font-sans text-display font-medium tabular-nums md:text-title">
        {formatDuration(summary.data?.seconds ?? 0)}
        <span className="ml-2 text-lead text-muted">h</span>
      </p>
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
