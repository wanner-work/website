import { useQuery } from '@tanstack/react-query'
import Button from '@/components/admin/ui/Button'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import useNow from '@/hooks/admin/useNow'
import getDayKey from '@/methods/pushups/days/getDayKey'
import challengesQuery from '@/methods/pushups/queries/challengesQuery'
import reactionsQuery from '@/methods/pushups/queries/reactionsQuery'
import ReactionButton from './ReactionButton'

interface Props {
  // The signed-in person, who is left out.
  userId?: string
}

// The running challenges of everyone else, with where they are today.
// Hidden while nobody else has one.
export default function PeopleList({ userId }: Props) {
  const challenges = useQuery(challengesQuery())
  const reactions = useQuery(reactionsQuery())
  const dayKey = getDayKey(new Date(useNow(true, 15_000)))
  const others = (challenges.data ?? []).filter(
    (challenge) =>
      challenge.user.id !== userId && challenge.status === 'running'
  )

  if (others.length === 0) {
    return null
  }

  return (
    <section className="animate-enter">
      <SectionHeader title="Im Team">
        {reactions.isLoadingError && (
          <Button size="sm" onClick={() => void reactions.refetch()}>
            Reaktionen erneut laden
          </Button>
        )}
      </SectionHeader>
      <List>
        {others.map((challenge) => {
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
                  reactions={(reactions.data ?? []).filter(
                    (reaction) =>
                      reaction.challengeId === challenge.id &&
                      reaction.day === today.day
                  )}
                  ready={reactions.data !== undefined && today.day === dayKey}
                />
              )}
            </ListItem>
          )
        })}
      </List>
    </section>
  )
}
