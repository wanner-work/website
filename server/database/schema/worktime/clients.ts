import { text, timestamp, uuid } from 'drizzle-orm/pg-core'
import worktime from './worktime'

const clients = worktime.table('clients', {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  address: text().notNull().default(''),
  archivedAt: timestamp({ withTimezone: true }),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
})

export default clients
