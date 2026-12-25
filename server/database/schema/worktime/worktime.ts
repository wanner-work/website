import { pgSchema } from 'drizzle-orm/pg-core'

// Every app keeps its tables in its own Postgres schema, named by the app id.
// The public schema holds only the shared tables of Better Auth.
const worktime = pgSchema('worktime')

export default worktime
