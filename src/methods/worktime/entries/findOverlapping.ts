import type EntryItem from '@/types/worktime/EntryItem'

interface Span {
  id: string
  start: number
  end: number
}

// Ids of the entries that overlap another entry of the same user in the list.
export default function findOverlapping(entries: EntryItem[]) {
  const now = Date.now()
  const sorted = entries
    .map((entry) => ({
      id: entry.id,
      user: entry.user?.id,
      start: entry.startedAt.getTime(),
      end: entry.endedAt?.getTime() ?? now
    }))
    .sort((a, b) => a.start - b.start)
  const ids = new Set<string>()
  // The entry reaching furthest so far, per user.
  const latest = new Map<string | undefined, Span>()

  for (const entry of sorted) {
    const previous = latest.get(entry.user)

    if (previous && entry.start < previous.end) {
      ids.add(entry.id)
      ids.add(previous.id)
    }

    if (!previous || entry.end > previous.end) {
      latest.set(entry.user, entry)
    }
  }

  return ids
}
