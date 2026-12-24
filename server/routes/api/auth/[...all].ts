import { defineHandler } from 'nitro'
import auth from '../../../handlers/auth'

// Better Auth: sign-in, sign-up, sessions, passkeys and API keys.
export default defineHandler((event) => auth.handler(event.req))
