// What an agent needs to know about the Worktime tools (worktime_*).
const MCP = {
  instructions: [
    'Worktime: time tracking. Data model: clients → projects → time entries. Every entry belongs to one project and one user; an entry without an end is the running timer (at most one per user).',
    'All times are ISO date-times; days, weeks (starting Monday) and months are meant in Europe/Zurich.',
    'Saving time rounds the duration with the rounding setting and splits it at midnight. When a result lists overlaps, tell the user.',
    'Before logging time, look up the project id with worktime_projects_list. Ask before deleting anything.',
    'Time is logged for you unless you pass userId; to log or move time for another person, look up their id with users_list.'
  ]
}

export default MCP
