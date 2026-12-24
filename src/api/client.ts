import { createORPCClient } from '@orpc/client'
import { RPCLink } from '@orpc/client/fetch'
import type { RouterClient } from '@orpc/server'
import redirectToLogin from '@/methods/auth/redirectToLogin'
import type router from '../../server/router'

// Typed client for the RPC handler at /rpc (server/routes/rpc). A 401 means
// the session has ended: go to the sign-in page and come back after.
const client: RouterClient<typeof router> = createORPCClient(
  new RPCLink({
    url: '/rpc',
    fetch: async (url, init) => {
      const response = await fetch(url, init)

      if (response.status === 401) {
        redirectToLogin()
      }

      return response
    }
  })
)

export default client
