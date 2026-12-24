import { apiKeyClient } from '@better-auth/api-key/client'
import { passkeyClient } from '@better-auth/passkey/client'
import { usernameClient } from 'better-auth/client/plugins'
import { createAuthClient } from 'better-auth/react'

// Client of Better Auth at /api/auth (server/handlers/auth.ts).
const authClient = createAuthClient({
  plugins: [usernameClient(), passkeyClient(), apiKeyClient()]
})

export default authClient
