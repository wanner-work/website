import PUSHUPS from './apps/PUSHUPS'
import USERS from './apps/USERS'
import WORKTIME from './apps/WORKTIME'

// The apps of the admin, in the order of the overview at /admin. Every app
// has its entry file in src/constants/apps/.
const APPS = {
  items: [WORKTIME, PUSHUPS, USERS]
}

export default APPS
