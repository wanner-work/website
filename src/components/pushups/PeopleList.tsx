import { useQuery } from '@tanstack/react-query'
import { Check } from 'lucide-react'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import challengesQuery from '@/methods/pushups/queries/challengesQuery'

interface Props {
  // The signed-in person, who is left out.
  userId?: string
}

// The running challenges of everyone else, with where they are today.
// Hidden while nobody else has one.
export default function PeopleList({ userId }: Props) {
  const challenges = useQuery(challengesQuery())
  const others = (challenges.data ?? []).filter(
    (challenge) =>
      challenge.user.id !== userId && challenge.status === 'running'
  )

  if (others.length === 0) {
    return null
  }

  return (
    <Section>
      <SectionHeader title="Alle" />
      <List>
        {others.map((challenge) => {
          const today = challenge.days.at(-1)

          return (
            <ListItem
              key={challenge.id}
              title={challenge.user.name}
              subtitle={today ? `Tag ${today.number}` : undefined}
              aside={
                today?.complete ? (
                  <span className="inline-flex items-center gap-1.5 text-foreground">
                    <Check aria-hidden="true" className="size-3.5" />
                    Geschafft
                  </span>
                ) : today ? (
                  `${today.done} von ${today.target}`
                ) : undefined
              }
            />
          )
        })}
      </List>
    </Section>
  )
}
