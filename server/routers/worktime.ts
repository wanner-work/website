import guardApp from '../methods/users/guardApp'
import createClient from '../procedures/worktime/clients/create'
import listClients from '../procedures/worktime/clients/list'
import removeClient from '../procedures/worktime/clients/remove'
import updateClient from '../procedures/worktime/clients/update'
import findEntryBounds from '../procedures/worktime/entries/bounds'
import createEntry from '../procedures/worktime/entries/create'
import listEntries from '../procedures/worktime/entries/list'
import findOverlaps from '../procedures/worktime/entries/overlaps'
import removeEntry from '../procedures/worktime/entries/remove'
import updateEntry from '../procedures/worktime/entries/update'
import createProject from '../procedures/worktime/projects/create'
import listProjects from '../procedures/worktime/projects/list'
import removeProject from '../procedures/worktime/projects/remove'
import updateProject from '../procedures/worktime/projects/update'
import reportPdf from '../procedures/worktime/reports/pdf'
import reportSummary from '../procedures/worktime/reports/summary'
import getSettings from '../procedures/worktime/settings/get'
import updateSettings from '../procedures/worktime/settings/update'
import currentTimer from '../procedures/worktime/timer/current'
import discardTimer from '../procedures/worktime/timer/discard'
import startTimer from '../procedures/worktime/timer/start'
import stopTimer from '../procedures/worktime/timer/stop'
import updateTimer from '../procedures/worktime/timer/update'

// The procedures of Worktime, under `worktime` in the router: served over RPC
// as `client.worktime.*` and to agents as MCP tools named `worktime_*`.
const worktime = guardApp('worktime').router({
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
    bounds: findEntryBounds,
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
  }
})

export default worktime
