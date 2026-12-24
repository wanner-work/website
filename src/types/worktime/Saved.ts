import type Outputs from './Outputs'

// The result of every write that stores time.
type Saved = Outputs['entries']['create']

export type { Saved as default }
