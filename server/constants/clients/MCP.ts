// What an agent needs to know about the Clients tools (clients_*).
const MCP = {
  instructions: [
    'Clients: the clients (customers) with their address, and their projects. Worktime tracks time on these projects, Invoices writes to these clients. They are created and changed only with clients_create, clients_update and clients_projects_*; people with access to Worktime or Invoices alone can list them.',
    'Look a client up with clients_list before creating one. Never invent an address. Ask before deleting anything; archive what is in use.'
  ]
}

export default MCP
