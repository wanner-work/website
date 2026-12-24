import type CurrentUser from './CurrentUser'

// Context of every procedure: who makes the request, from the session cookie
// (/rpc) or the API key (/mcp).
export default interface Context {
  user: CurrentUser
}
