const MCP = {
  name: 'worktime',
  title: 'worktime · wanner.work',
  version: '0.1.0',
  instructions: [
    'Personal time tracking of Jonas Wanner (wanner.work).',
    'Data model: clients → projects → time entries. Every entry belongs to one project; an entry without an end is the running timer (at most one).',
    'All times are ISO date-times; days, weeks (starting Monday) and months are meant in Europe/Zurich.',
    'Saving time rounds the duration with the rounding setting and splits it at midnight. When a result lists overlaps, tell the user.',
    'Before logging time, look up the project id with projects_list. Ask before deleting anything.'
  ].join('\n')
}

export default MCP
