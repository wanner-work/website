import guardApp from '../methods/users/guardApp'
import endChallenge from '../procedures/pushups/challenge/end'
import getChallenge from '../procedures/pushups/challenge/get'
import listChallenges from '../procedures/pushups/challenge/list'
import startChallenge from '../procedures/pushups/challenge/start'
import confirmDay from '../procedures/pushups/days/confirm'
import listReactions from '../procedures/pushups/reactions/list'
import setReaction from '../procedures/pushups/reactions/set'
import addSet from '../procedures/pushups/sets/add'
import removeSet from '../procedures/pushups/sets/remove'

// The procedures of Push-ups, under `pushups` in the router: served over RPC
// as `client.pushups.*` and to agents as MCP tools named `pushups_*`.
const pushups = guardApp('pushups').router({
  challenge: {
    get: getChallenge,
    list: listChallenges,
    start: startChallenge,
    end: endChallenge
  },
  sets: {
    add: addSet,
    remove: removeSet
  },
  days: {
    confirm: confirmDay
  },
  reactions: {
    list: listReactions,
    set: setReaction
  }
})

export default pushups
