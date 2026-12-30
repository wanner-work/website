import { sql } from 'drizzle-orm'
import {
  date,
  index,
  integer,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core'
import type EndReason from '@/types/pushups/EndReason'
import user from '../user'
import pushups from './pushups'

// A challenge of one person: day n asks for `startCount + n - 1` push-ups,
// counted from `startedOn` (a day in Europe/Zurich). A challenge without
// `endedAt` is running; the partial unique index allows one per user. A
// missed day ends it too, but that is computed on read and only stored here
// once the challenge is closed (a new start or an explicit end).
const challenges = pushups.table(
  'challenges',
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'restrict' }),
    startCount: integer().notNull(),
    startedOn: date().notNull(),
    endedAt: timestamp({ withTimezone: true }),
    // The last day of the challenge: the missed day or the day it was ended.
    endedOn: date(),
    endReason: text().$type<EndReason>(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    // The latest challenge of a person; also serves the foreign key.
    index().on(table.userId, table.createdAt),
    uniqueIndex('challenges_single_running')
      .on(table.userId)
      .where(sql`${table.endedAt} is null`)
  ]
)

export default challenges
