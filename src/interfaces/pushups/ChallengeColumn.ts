import type ChallengeDay from '@/types/pushups/ChallengeDay'

// A column of the day chart: a day of the challenge, or one still to come.
export default interface ChallengeColumn extends ChallengeDay {
  future: boolean
}
