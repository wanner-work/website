import guardApp from '../methods/users/guardApp'
import access from '../procedures/users/access'
import createUser from '../procedures/users/create'
import grant from '../procedures/users/grant'
import listUsers from '../procedures/users/list'
import setPassword from '../procedures/users/password'
import removeUser from '../procedures/users/remove'
import updateUser from '../procedures/users/update'

// The procedures of the Users app, under `users` in the router. Only
// `list` is an MCP tool (`users_list`): agents can see who works here, but
// not manage accounts (server/handlers/mcp.ts).
const users = {
  access,
  list: listUsers,
  ...guardApp('users').router({
    create: createUser,
    update: updateUser,
    grant,
    password: setPassword,
    remove: removeUser
  })
}

export default users
