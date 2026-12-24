import createClient from './procedures/clients/create'
import listClients from './procedures/clients/list'
import removeClient from './procedures/clients/remove'
import updateClient from './procedures/clients/update'
import createEntry from './procedures/entries/create'
import listEntries from './procedures/entries/list'
import findOverlaps from './procedures/entries/overlaps'
import removeEntry from './procedures/entries/remove'
import updateEntry from './procedures/entries/update'
import createProject from './procedures/projects/create'
import listProjects from './procedures/projects/list'
import removeProject from './procedures/projects/remove'
import updateProject from './procedures/projects/update'
import reportPdf from './procedures/reports/pdf'
import reportSummary from './procedures/reports/summary'
import getSettings from './procedures/settings/get'
import updateSettings from './procedures/settings/update'
import currentTimer from './procedures/timer/current'
import discardTimer from './procedures/timer/discard'
import startTimer from './procedures/timer/start'
import stopTimer from './procedures/timer/stop'
import updateTimer from './procedures/timer/update'
import createUser from './procedures/users/create'
import listUsers from './procedures/users/list'
import removeUser from './procedures/users/remove'

// Every procedure is served to the app over RPC (/rpc) and, except managing
// users, to agents as an MCP tool (/mcp), named by its path, e.g.
// `timer_start`.
const router = {
  clients: {
    list: listClients,
    create: createClient,
    update: updateClient,
    remove: removeClient
  },
  projects: {
    list: listProjects,
    create: createProject,
    update: updateProject,
    remove: removeProject
  },
  entries: {
    list: listEntries,
    create: createEntry,
    update: updateEntry,
    remove: removeEntry,
    overlaps: findOverlaps
  },
  timer: {
    current: currentTimer,
    start: startTimer,
    stop: stopTimer,
    update: updateTimer,
    discard: discardTimer
  },
  reports: {
    summary: reportSummary,
    pdf: reportPdf
  },
  settings: {
    get: getSettings,
    update: updateSettings
  },
  users: {
    list: listUsers,
    create: createUser,
    remove: removeUser
  }
}

export default router
