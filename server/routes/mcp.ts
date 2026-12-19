import {
  hostHeaderValidationResponse,
  localhostAllowedHostnames,
  localhostAllowedOrigins,
  originValidationResponse
} from '@modelcontextprotocol/server'
import { defineHandler } from 'nitro'
import mcp from '../handlers/mcp'

// Streamable HTTP MCP endpoint. Only reachable from localhost: requests with
// a foreign Host or Origin header are rejected (DNS rebinding protection).
export default defineHandler((event) => {
  const rejected =
    hostHeaderValidationResponse(event.req, localhostAllowedHostnames()) ??
    originValidationResponse(event.req, localhostAllowedOrigins())

  return rejected ?? mcp.fetch(event.req)
})
