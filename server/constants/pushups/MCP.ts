// What an agent needs to know about the Push-ups tools (pushups_*).
const MCP = {
  instructions: [
    'Push-ups: a daily push-up challenge per person. Day n asks for the start count + (n − 1) push-ups; the start count is chosen when a challenge starts (default 50).',
    'Log sets with pushups_sets_add (the sets of a day add up) or confirm a whole day with pushups_days_confirm. Days are yyyy-MM-dd in Europe/Zurich; only today and yesterday can be written. A day still short once the next day has ended ends the challenge for good.',
    'Everyone sees every challenge (pushups_challenge_list, pushups_challenge_get with userId); challenge and set writes act on your own. Ask before ending a challenge, replacing a running one or deleting a set.',
    'Motivate someone with pushups_reactions_set: one reaction per person and challenge day, for today on someone else’s running challenge. Use null to take it back. pushups_reactions_list shows today and yesterday.'
  ]
}

export default MCP
