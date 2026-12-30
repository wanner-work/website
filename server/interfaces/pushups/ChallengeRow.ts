import type EndReason from '@/types/pushups/EndReason'

// A challenge with the name of its person, as its state is computed from it.
export default interface ChallengeRow {
  id: string
  userId: string
  userName: string
  startCount: number
  startedOn: string
  endedOn: string | null
  endReason: EndReason | null
}
