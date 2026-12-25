import createUser from './procedures/users/create'
import listUsers from './procedures/users/list'
import removeUser from './procedures/users/remove'
import worktime from './routers/worktime'

// The shared procedures (users) and one namespace per app, named by its id
// (server/routers/<id>.ts). Every procedure is served to the admin over RPC
// (/rpc) and, except managing users, to agents as an MCP tool (/mcp), named by
// its path, e.g. `worktime_timer_start`.
const router = {
  users: {
    list: listUsers,
    create: createUser,
    remove: removeUser
  },
  worktime
}

export default router
