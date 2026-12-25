import { useQuery } from '@tanstack/react-query'
import orpc from '@/api/orpc'
import Delta from '@/components/worktime/ui/Delta'
import useSessionUser from '@/hooks/auth/useSessionUser'
import useNow from '@/hooks/worktime/useNow'
import useTimer from '@/hooks/worktime/useTimer'
import formatDuration from '@/methods/worktime/format/formatDuration'
import getRange from '@/methods/worktime/time/getRange'

// "Total Balance" of the reference: your hours of this week, live while the
// timer runs, compared to the same part of last week.
export default function WeekHero() {
  const { running } = useTimer()
  const user = useSessionUser()
  const userIds = user ? [user.id] : undefined
  const now = useNow(Boolean(running), 30_000)
  const week = getRange('week', now)
  const previous = getRange('week', now, -1)
  const elapsed = now - week.from.getTime()
  const current = useQuery(
    orpc.worktime.reports.summary.queryOptions({
      input: { from: week.from, to: week.to, userIds },
      enabled: Boolean(user),
      refetchInterval: running ? 60_000 : false
    })
  )
  const before = useQuery(
    orpc.worktime.reports.summary.queryOptions({
      input: {
        from: previous.from,
        to: new Date(previous.from.getTime() + elapsed),
        userIds
      },
      enabled: Boolean(user),
      staleTime: 5 * 60_000
    })
  )
  const seconds = current.data?.seconds ?? 0

  return (
    <div>
      <p className="text-sm text-muted">Diese Woche</p>
      <div className="mt-1 flex flex-wrap items-end gap-x-5 gap-y-2">
        <p className="text-hero font-medium tabular-nums">
          {formatDuration(seconds)}
          <span className="ml-2 text-4xl text-muted">h</span>
        </p>
        <div className="pb-3">
          <Delta
            current={seconds}
            previous={before.data?.seconds ?? 0}
            label="vs. Vorwoche bis jetzt"
          />
        </div>
      </div>
    </div>
  )
}
