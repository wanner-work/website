import pushups from './routers/pushups'
import users from './routers/users'
import worktime from './routers/worktime'

// One namespace per app, named by its id (server/routers/<id>.ts). Every
// procedure is served to the admin over RPC (/rpc) and, except managing
// users, to agents as an MCP tool (/mcp), named by its path, e.g.
// `worktime_timer_start`.
const router = {
  pushups,
  users,
  worktime
}

export default router
