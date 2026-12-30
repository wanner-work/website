import type EndReason from './EndReason'

// A challenge runs until a day is missed or it is ended by hand.
type ChallengeStatus = 'running' | EndReason

export type { ChallengeStatus as default }
