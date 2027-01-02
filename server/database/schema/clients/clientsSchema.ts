import { pgSchema } from 'drizzle-orm/pg-core'

// The tables of the Clients app, in its own Postgres schema. Worktime and
// Invoices refer to them.
const clientsSchema = pgSchema('clients')

export default clientsSchema
