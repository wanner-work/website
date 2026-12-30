import { date, index, integer, timestamp, uuid } from 'drizzle-orm/pg-core'
import challenges from './challenges'
import pushups from './pushups'

// Push-ups done at once. The sets of a day add up to what was done that day;
// confirming a day stores the rest as one set.
const sets = pushups.table(
  'sets',
  {
    id: uuid().primaryKey().defaultRandom(),
    challengeId: uuid()
      .notNull()
      .references(() => challenges.id, { onDelete: 'cascade' }),
    day: date().notNull(),
    count: integer().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [index().on(table.challengeId, table.day)]
)

export default sets
