import { apiKey } from '@better-auth/api-key'
import { drizzleAdapter } from '@better-auth/drizzle-adapter'
import { passkey } from '@better-auth/passkey'
import { betterAuth } from 'better-auth'
import { APIError } from 'better-auth/api'
import { username } from 'better-auth/plugins'
import { count } from 'drizzle-orm'
import AUTH from '../constants/AUTH'
import database from '../database/database'
import * as schema from '../database/schema'

const baseURL = process.env.BETTER_AUTH_URL ?? AUTH.url

// Authentication of the admin: accounts with username and password, plus
// passkeys. Sign-up over HTTP is open only while no account exists (the setup
// page). After that, accounts are created only by a signed-in user through the
// `users.create` procedure, which calls the API on the server (no request).
// API keys authenticate MCP clients.
const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(database, { provider: 'pg', schema }),
  emailAndPassword: { enabled: true, minPasswordLength: 10 },
  // Counted in Postgres: on Vercel every function instance has its own
  // memory, so the default memory store would hardly slow down guessing.
  rateLimit: { storage: 'database' },
  databaseHooks: {
    user: {
      create: {
        before: async (_user, context) => {
          if (!context?.request) {
            return
          }

          const [row] = await database
            .select({ users: count() })
            .from(schema.user)

          if ((row?.users ?? 0) > 0) {
            throw new APIError('FORBIDDEN', {
              message: 'Sign-up is closed. Ask a user to create an account.'
            })
          }
        }
      }
    }
  },
  plugins: [
    username(),
    passkey({ rpID: new URL(baseURL).hostname, rpName: AUTH.name }),
    apiKey({
      defaultPrefix: AUTH.keyPrefix,
      apiKeyHeaders: ['x-api-key'],
      enableMetadata: true,
      // The default (10 requests a day) is meant for public APIs; an agent
      // makes many calls in a row.
      rateLimit: { enabled: true, timeWindow: 60_000, maxRequests: 600 }
    })
  ]
})

export default auth
