import {
  date,
  index,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core'
import type ReactionKind from '@/types/pushups/ReactionKind'
import user from '../user'
import challenges from './challenges'
import pushups from './pushups'

const reactions = pushups.table(
  'reactions',
  {
    id: uuid().primaryKey().defaultRandom(),
    challengeId: uuid()
      .notNull()
      .references(() => challenges.id, { onDelete: 'cascade' }),
    day: date().notNull(),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'restrict' }),
    kind: text().$type<ReactionKind>().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    uniqueIndex().on(table.challengeId, table.day, table.userId),
    index().on(table.userId),
    index().on(table.day)
  ]
)

export default reactions
