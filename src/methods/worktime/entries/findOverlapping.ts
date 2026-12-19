import type EntryItem from '@/types/worktime/EntryItem'

// Ids of the entries that overlap another one in the list.
export default function findOverlapping(entries: EntryItem[]) {
  const now = Date.now()
  const sorted = entries
    .map((entry) => ({
      id: entry.id,
      start: entry.startedAt.getTime(),
      end: entry.endedAt?.getTime() ?? now
    }))
    .sort((a, b) => a.start - b.start)
  const ids = new Set<string>()
  let latest: (typeof sorted)[number] | undefined

  for (const entry of sorted) {
    if (latest && entry.start < latest.end) {
      ids.add(entry.id)
      ids.add(latest.id)
    }

    if (!latest || entry.end > latest.end) {
      latest = entry
    }
  }

  return ids
}
