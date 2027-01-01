import { apiKey } from '@better-auth/api-key'
import { drizzleAdapter } from '@better-auth/drizzle-adapter'
import { passkey } from '@better-auth/passkey'
import { betterAuth } from 'better-auth'
import { APIError } from 'better-auth/api'
import { admin, username } from 'better-auth/plugins'
import { adminAc, userAc } from 'better-auth/plugins/admin/access'
import { count } from 'drizzle-orm'
import AUTH from '../constants/AUTH'
import database from '../database/database'
import * as schema from '../database/schema'

const baseURL = process.env.BETTER_AUTH_URL ?? AUTH.url

// Authentication of the admin: accounts with username and password, plus
// passkeys. Sign-up over HTTP is open only while no account exists (the setup
// page). After that, accounts are created only by an admin through the
// `users.create` procedure and the admin plugin's server API (no request).
// API keys authenticate MCP clients.
const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(database, { provider: 'pg', schema }),
  emailAndPassword: { enabled: true, minPasswordLength: 10 },
  // Account mutations go through our RPC procedures, which also preserve
  // app data and prevent an admin from locking themselves out.
  disabledPaths: [
    '/admin/set-role',
    '/admin/update-user',
    '/admin/remove-user',
    '/admin/set-user-password',
    '/admin/ban-user',
    '/admin/unban-user',
    '/admin/impersonate-user',
    '/admin/stop-impersonating',
    '/admin/revoke-user-session',
    '/admin/revoke-user-sessions',
    '/admin/create-user'
  ],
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
              message: 'Sign-up is closed. Ask an admin to create an account.'
            })
          }

          return { data: { ..._user, role: 'admin' } }
        }
      }
    }
  },
  plugins: [
    admin({
      defaultRole: 'normal',
      adminRoles: ['admin'],
      roles: { admin: adminAc, normal: userAc }
    }),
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
