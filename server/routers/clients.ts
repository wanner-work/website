import guardApp from '../methods/users/guardApp'
import create from '../procedures/clients/create'
import list from '../procedures/clients/list'
import createProject from '../procedures/clients/projects/create'
import listProjects from '../procedures/clients/projects/list'
import removeProject from '../procedures/clients/projects/remove'
import updateProject from '../procedures/clients/projects/update'
import remove from '../procedures/clients/remove'
import update from '../procedures/clients/update'

// Worktime and Invoices pick clients and projects, so their users may read
// them. Only Clients itself changes them.
const reader = guardApp('clients', 'worktime', 'invoices')
const editor = guardApp('clients')

// The procedures of Clients, under `clients` in the router: served over RPC
// as `client.clients.*` and to agents as MCP tools named `clients_*` and
// `clients_projects_*`.
const clients = {
  ...reader.router({ list }),
  ...editor.router({ create, update, remove }),
  projects: {
    ...reader.router({ list: listProjects }),
    ...editor.router({
      create: createProject,
      update: updateProject,
      remove: removeProject
    })
  }
}

export default clients
