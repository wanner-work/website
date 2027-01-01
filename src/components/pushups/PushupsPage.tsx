import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import PageHeader from '@/components/admin/ui/PageHeader'
import Skeleton from '@/components/admin/ui/Skeleton'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import SITE from '@/constants/SITE'
import useSessionUser from '@/hooks/auth/useSessionUser'
import challengeQuery from '@/methods/pushups/queries/challengeQuery'
import challengesQuery from '@/methods/pushups/queries/challengesQuery'
import reactionsQuery from '@/methods/pushups/queries/reactionsQuery'
import ChallengeBoard from './ChallengeBoard'
import EndChallenge from './EndChallenge'
import LastChallenge from './LastChallenge'
import PeopleList from './PeopleList'
import PushupsSkeleton from './PushupsSkeleton'
import StartPanel from './StartPanel'

// The Push-ups app: your challenge of today, or the start of a new one, and
// the challenges of everyone else.
export default function PushupsPage() {
  const user = useSessionUser()
  const challenge = useQuery(challengeQuery())
  const challenges = useQuery(challengesQuery())
  const reactions = useQuery(reactionsQuery())
  const state = challenge.data
  const running = state?.status === 'running'
  const pending =
    challenge.isPending || challenges.isPending || reactions.isPending
  const team = challenges.data?.filter(
    (item) => item.user.id !== user?.id && item.status === 'running'
  )

  useEffect(() => {
    // Push-ups is German; the rest of wanner.work is English.
    document.title = `Push-ups · ${SITE.name}`
    document.documentElement.lang = 'de-CH'

    return () => {
      document.documentElement.lang = 'en'
    }
  }, [])

  return (
    <div
      aria-busy={pending}
      className="flex flex-col gap-10 px-4 py-8 md:px-6 md:py-10"
    >
      <PageHeader
        title="Push-ups"
        info={
          <InfoTip label="Push-ups">
            Jeden Tag eine mehr als am Vortag. Die Sätze eines Tages zählen
            zusammen. Gestern lässt sich bis Mitternacht nachtragen, ein
            verpasster Tag beendet die Challenge.
          </InfoTip>
        }
      >
        {pending && (challenge.isPending || running) ? (
          <Skeleton className="h-4 w-32" />
        ) : running ? (
          <EndChallenge />
        ) : null}
      </PageHeader>
      {pending ? (
        <PushupsSkeleton
          running={challenge.isPending || running}
          teamRows={team?.length}
        />
      ) : (
        <>
          {state && running ? (
            <ChallengeBoard state={state} reactions={reactions.data ?? []} />
          ) : (
            <StartPanel />
          )}
          {team && team.length > 0 && (
            <PeopleList
              challenges={team}
              reactions={reactions.data}
              onRetryReactions={
                reactions.isLoadingError
                  ? () => void reactions.refetch()
                  : undefined
              }
            />
          )}
          {state && !running && <LastChallenge key={state.id} state={state} />}
        </>
      )}
    </div>
  )
}
