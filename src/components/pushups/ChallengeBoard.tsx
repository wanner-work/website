import { play } from '@anaarsonist/ruido'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import Segmented from '@/components/admin/ui/Segmented'
import usePushupMutations from '@/hooks/pushups/usePushupMutations'
import type Burst from '@/interfaces/pushups/Burst'
import reactionsQuery from '@/methods/pushups/queries/reactionsQuery'
import type ChallengeState from '@/types/pushups/ChallengeState'
import ChallengeStats from './ChallengeStats'
import DayControls from './DayControls'
import DayPanel from './DayPanel'
import ReceivedReactions from './ReceivedReactions'
import SetList from './SetList'

interface Props {
  state: ChallengeState
}

type Choice = 'today' | 'yesterday'

// A running challenge: the day in one frame (figure and bar, the controls,
// the figures of the challenge), then the sets of the day. While
// yesterday is still short it can be chosen and finished until midnight.
// A day that gets done here plays the burst with a sound and a buzz.
export default function ChallengeBoard({ state }: Props) {
  const { add, remove, confirm } = usePushupMutations()
  const reactions = useQuery(reactionsQuery())
  const received = (reactions.data ?? []).filter(
    (reaction) => reaction.challengeId === state.id && reaction.sender !== null
  )
  const [choice, setChoice] = useState<Choice>('today')
  const [seen, setSeen] = useState(state)
  const [burst, setBurst] = useState<Burst | null>(null)
  const today = state.days.at(-1)!
  const previous = state.days.at(-2)
  const yesterday =
    previous && state.open.includes(previous.day) ? previous : undefined
  const switchable = Boolean(
    yesterday &&
    (!yesterday.complete ||
      choice === 'yesterday' ||
      received.some((reaction) => reaction.day === yesterday.day))
  )
  const day = switchable && choice === 'yesterday' ? yesterday! : today
  const sets = state.sets.filter((set) => set.day === day.day)

  if (seen !== state) {
    const finished = state.days.find(
      (item) =>
        item.complete &&
        seen.days.some((old) => old.day === item.day && !old.complete)
    )

    if (finished) {
      setBurst({ day: finished.day, count: (burst?.count ?? 0) + 1 })
    }

    setSeen(state)
  }

  useEffect(() => {
    if (!burst) {
      return
    }

    play('success', { emphasis: 'strong' })

    if ('vibrate' in navigator) {
      navigator.vibrate([14, 70, 32])
    }
  }, [burst])

  return (
    <div className="flex flex-col gap-10">
      <section aria-label="Heute" className="border border-line">
        <DayPanel
          day={day}
          burst={burst?.day === day.day ? burst.count : undefined}
          switcher={
            switchable && yesterday ? (
              <div className="flex items-center gap-3">
                {!yesterday.complete && (
                  <span className="text-sm text-warning tabular-nums">
                    Gestern fehlen {yesterday.target - yesterday.done}
                  </span>
                )}
                <Segmented
                  label="Tag"
                  value={choice}
                  onChange={setChoice}
                  options={[
                    { value: 'yesterday', label: 'Gestern' },
                    { value: 'today', label: 'Heute' }
                  ]}
                />
              </div>
            ) : undefined
          }
        />
        <DayControls
          day={day}
          yesterday={day !== today}
          onAdd={(count) => add.mutate({ count, day: day.day })}
          onConfirm={() => confirm.mutate({ day: day.day })}
        />
        <ReceivedReactions
          reactions={received.filter((reaction) => reaction.day === day.day)}
        />
        <ChallengeStats
          total={state.total}
          daysDone={state.daysDone}
          tomorrow={today.target + 1}
        />
      </section>
      {sets.length > 0 && (
        <section className="animate-enter">
          <SectionHeader
            title={day === today ? 'Sätze heute' : 'Sätze gestern'}
          />
          <SetList sets={sets} onRemove={(id) => remove.mutate({ id })} />
        </section>
      )}
    </div>
  )
}
