import type database from '../database/database'

// The database itself or an open transaction of it.
type Executor =
  | typeof database
  | Parameters<Parameters<typeof database.transaction>[0]>[0]

export type { Executor as default }
