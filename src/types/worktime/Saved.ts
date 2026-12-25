import type Outputs from '../admin/Outputs'

// The result of every write that stores time.
type Saved = Outputs['worktime']['entries']['create']

export type { Saved as default }
