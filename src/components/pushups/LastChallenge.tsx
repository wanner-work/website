import { useState } from 'react'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import ListMore from '@/components/admin/ui/list/ListMore'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import formatDay from '@/methods/pushups/days/formatDay'
import type ChallengeState from '@/types/pushups/ChallengeState'

interface Props {
  state: ChallengeState
}

const VISIBLE_DAYS = 4

export default function LastChallenge({ state }: Props) {
  const [expanded, setExpanded] = useState(false)
  const days = state.days.toReversed()
  const visible = expanded ? days : days.slice(0, VISIBLE_DAYS)

  if (days.length === 0) {
    return null
  }

  return (
    <section className="animate-enter">
      <SectionHeader title="Letzte Challenge" />
      <List plain>
        {visible.map((day) => (
          <ListItem
            key={day.day}
            variant="surface"
            title={`Tag ${day.number}`}
            subtitle={formatDay(day.day, 'd. MMMM yyyy')}
            aside={
              <span className="flex flex-col items-end gap-0.5">
                {day.complete && (
                  <span className="text-foreground">Geschafft</span>
                )}
                {state.status === 'missed' && day.day === state.endedOn && (
                  <span className="text-warning">Verpasst</span>
                )}
                <span className="text-meta">
                  {day.done} von {day.target}
                </span>
              </span>
            }
          />
        ))}
        {days.length > VISIBLE_DAYS && (
          <ListMore
            expanded={expanded}
            onToggle={() => setExpanded(!expanded)}
          />
        )}
      </List>
    </section>
  )
}
