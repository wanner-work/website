import { defineHandler } from 'nitro'
import mcp from '../handlers/mcp'
import findApiKeyUser from '../methods/auth/findApiKeyUser'

// Streamable HTTP MCP endpoint, reachable from anywhere with an API key
// (created in the admin under Account).
export default defineHandler(async (event) => {
  const user = await findApiKeyUser(event.req)

  if (!user) {
    return Response.json(
      {
        jsonrpc: '2.0',
        error: { code: -32_001, message: 'A valid API key is required.' },
        id: null
      },
      { status: 401, headers: { 'www-authenticate': 'Bearer' } }
    )
  }

  // The MCP handler hands `authInfo` to the server factory, which passes the
  // user on to the procedures.
  return mcp.fetch(event.req, {
    authInfo: { token: '', clientId: user.id, scopes: [], extra: { user } }
  })
})
