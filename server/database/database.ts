import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import DATABASE from '../constants/DATABASE'
import * as schema from './schema'

const connection = postgres(process.env.DATABASE_URL ?? DATABASE.url, {
  onnotice: () => {}
})

const database = drizzle(connection, { schema, casing: 'snake_case' })

export default database
