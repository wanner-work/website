import { text, timestamp, uuid } from 'drizzle-orm/pg-core'
import clientsSchema from './clientsSchema'

// The address is structured, as the Swiss QR-bill requires. It may be empty:
// only an invoice needs it.
const clients = clientsSchema.table('clients', {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  street: text().notNull().default(''),
  houseNumber: text().notNull().default(''),
  postalCode: text().notNull().default(''),
  city: text().notNull().default(''),
  country: text().notNull().default('CH'),
  archivedAt: timestamp({ withTimezone: true }),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
})

export default clients
