import { pgSchema } from 'drizzle-orm/pg-core'

// The tables of the Push-ups app, in its own Postgres schema.
const pushups = pgSchema('pushups')

export default pushups
