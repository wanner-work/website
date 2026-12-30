import { useQuery } from '@tanstack/react-query'
import { Check } from 'lucide-react'
import Figure from '@/components/admin/figure/Figure'
import useSessionUser from '@/hooks/auth/useSessionUser'
import challengesQuery from '@/methods/pushups/queries/challengesQuery'

// The cover of Push-ups on the apps page: your push-ups of today against the
// target, and where everyone else is.
export default function PushupsPreview() {
  const user = useSessionUser()
  const challenges = useQuery(challengesQuery())
  const running = (challenges.data ?? []).filter(
    (challenge) => challenge.status === 'running'
  )
  const own = running.find((challenge) => challenge.user.id === user?.id)
  const others = running.filter((challenge) => challenge !== own).slice(0, 4)
  const today = own?.days.at(-1)

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 font-mono text-meta md:p-5">
      <div className="flex justify-between gap-4">
        <span>
          Fig. 2 <span className="text-muted">Push-ups today</span>
        </span>
        <span className="text-muted tabular-nums">
          {today ? `Day ${today.number}` : 'No challenge'}
        </span>
      </div>
      <p className="flex items-baseline gap-2 font-sans font-medium">
        <Figure value={today?.done ?? 0} size="figure" />
        {today && (
          <span className="text-lead text-muted tabular-nums">
            / {today.target}
          </span>
        )}
        {today?.complete && (
          <Check aria-label="Done" className="size-6 self-center" />
        )}
      </p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-muted">
        {others.length > 0 ? (
          others.map((challenge) => {
            const day = challenge.days.at(-1)

            return (
              <li key={challenge.id} className="flex items-center gap-1.5">
                {challenge.user.name}
                <span className="text-faint tabular-nums">
                  {day?.complete ? 'done' : `${day?.done ?? 0}/${day?.target}`}
                </span>
              </li>
            )
          })
        ) : (
          <li>No one else yet</li>
        )}
      </ul>
    </div>
  )
}
