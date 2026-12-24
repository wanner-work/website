// Query keys of the auth data in the TanStack query client.
const AUTH_QUERIES = {
  all: ['auth'],
  session: ['auth', 'session'],
  setup: ['auth', 'setup'],
  passkeys: ['auth', 'passkeys'],
  apiKeys: ['auth', 'api-keys']
}

export default AUTH_QUERIES
