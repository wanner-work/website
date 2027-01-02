import CLIENTS_MCP from './clients/MCP'
import INVOICES_MCP from './invoices/MCP'
import PUSHUPS_MCP from './pushups/MCP'
import WORKTIME_MCP from './worktime/MCP'

// The MCP server of the admin: the tools of every app, prefixed with the app
// id (`worktime_*`), and the shared `users_list`.
const MCP = {
  name: 'wanner-work',
  title: 'wanner.work admin',
  version: '0.3.0',
  instructions: [
    'The admin apps of Jonas Wanner (wanner.work). Tools are named <app>_<area>_<action>; users_list lists the people who use them.',
    'API keys inherit the current app access of their owner. A forbidden app requires a grant from an admin. Only admins manage users and app access.',
    ...CLIENTS_MCP.instructions,
    ...WORKTIME_MCP.instructions,
    ...PUSHUPS_MCP.instructions,
    ...INVOICES_MCP.instructions
  ].join('\n')
}

export default MCP
