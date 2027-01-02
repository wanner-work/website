import { pgSchema } from 'drizzle-orm/pg-core'

// The tables of the Invoices app, in its own Postgres schema.
const invoices = pgSchema('invoices')

export default invoices
