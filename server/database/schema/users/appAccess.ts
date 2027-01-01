import { text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import user from '../user'
import users from './users'

const appAccess = users.table(
  'app_access',
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: text()
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    appId: text().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
  },
  (table) => [uniqueIndex().on(table.userId, table.appId)]
)

export default appAccess
