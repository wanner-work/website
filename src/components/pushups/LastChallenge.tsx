import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import formatDay from '@/methods/pushups/days/formatDay'
import type ChallengeState from '@/types/pushups/ChallengeState'
import ChallengeStats from './ChallengeStats'
import DayChart from './DayChart'

interface Props {
  state: ChallengeState
}

// A challenge that is over: how it ended, its figures and its days.
export default function LastChallenge({ state }: Props) {
  const last = state.days.at(-1)
  const ended = state.endedOn ? formatDay(state.endedOn, 'd. MMMM yyyy') : ''

  return (
    <Section>
      <SectionHeader title="Letzte Challenge" />
      <p className="text-sm text-muted">
        {state.status === 'missed' && last
          ? `Tag ${last.number} am ${ended} nicht geschafft.`
          : `Am ${ended} beendet.`}
      </p>
      <div className="mt-5 border-b border-line">
        <ChallengeStats total={state.total} daysDone={state.daysDone} />
      </div>
      <div className="mt-6">
        <DayChart
          days={state.days}
          missed={state.status === 'missed' ? state.endedOn : undefined}
        />
      </div>
    </Section>
  )
}
