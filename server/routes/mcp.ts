import { defineHandler } from 'nitro'
import mcp from '../handlers/mcp'
import hasApiKey from '../methods/auth/hasApiKey'

// Streamable HTTP MCP endpoint, reachable from anywhere with an API key
// (created in the admin under Account).
export default defineHandler(async (event) => {
  if (!(await hasApiKey(event.req))) {
    return Response.json(
      {
        jsonrpc: '2.0',
        error: { code: -32_001, message: 'A valid API key is required.' },
        id: null
      },
      { status: 401, headers: { 'www-authenticate': 'Bearer' } }
    )
  }

  return mcp.fetch(event.req)
})
