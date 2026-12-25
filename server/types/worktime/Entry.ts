import type findEntries from '../../methods/worktime/entries/findEntries'

type Entry = Awaited<ReturnType<typeof findEntries>>[number]

export type { Entry as default }
