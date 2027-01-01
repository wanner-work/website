import Button from '@/components/admin/ui/Button'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import useNow from '@/hooks/admin/useNow'
import getDayKey from '@/methods/pushups/days/getDayKey'
import type ChallengeState from '@/types/pushups/ChallengeState'
import type Reaction from '@/types/pushups/Reaction'
import ReactionButton from './ReactionButton'

interface Props {
  challenges: ChallengeState[]
  reactions?: Reaction[]
  onRetryReactions?: () => void
}

// The running challenges of everyone else, with where they are today.
export default function PeopleList({
  challenges,
  reactions,
  onRetryReactions
}: Props) {
  const dayKey = getDayKey(new Date(useNow(true, 15_000)))

  return (
    <section className="animate-enter">
      <SectionHeader title="Im Team">
        {onRetryReactions && (
          <Button size="sm" onClick={onRetryReactions}>
            Reaktionen erneut laden
          </Button>
        )}
      </SectionHeader>
      <List>
        {challenges.map((challenge) => {
          const today = challenge.days.at(-1)

          return (
            <ListItem
              key={challenge.id}
              title={challenge.user.name}
              subtitle={
                today && (
                  <span className="flex flex-wrap gap-x-3 tabular-nums">
                    <span>Tag {today.number}</span>
                    <span
                      className={today.complete ? 'text-foreground' : undefined}
                    >
                      {today.complete
                        ? 'Geschafft'
                        : `${today.done} von ${today.target}`}
                    </span>
                  </span>
                )
              }
            >
              {today && (
                <ReactionButton
                  challengeId={challenge.id}
                  day={today.day}
                  name={challenge.user.name}
                  reactions={(reactions ?? []).filter(
                    (reaction) =>
                      reaction.challengeId === challenge.id &&
                      reaction.day === today.day
                  )}
                  ready={reactions !== undefined && today.day === dayKey}
                />
              )}
            </ListItem>
          )
        })}
      </List>
    </section>
  )
}
