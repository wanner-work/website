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

// Authentication of the admin: one account with username and password, plus
// passkeys. Sign-up is open only while no account exists (the setup page);
// after that every new user is rejected. API keys authenticate MCP clients.
const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(database, { provider: 'pg', schema }),
  emailAndPassword: { enabled: true, minPasswordLength: 10 },
  databaseHooks: {
    user: {
      create: {
        before: async () => {
          const [row] = await database
            .select({ users: count() })
            .from(schema.user)

          if ((row?.users ?? 0) > 0) {
            throw new APIError('FORBIDDEN', {
              message: 'Es gibt schon ein Konto.'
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
