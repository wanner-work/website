import { TZDate } from '@date-fns/tz'
import { format } from 'date-fns'
import TIME from '@/constants/worktime/TIME'
import type Bucket from '@/types/worktime/Bucket'
import type Entry from '../../../types/worktime/Entry'
import getBuckets from './getBuckets'

interface Options {
  from: Date
  to: Date
  bucket: Bucket
}

// Adds up the entries inside the period: totals, per project, per client and
// per bucket. Entries reaching over the edges only count with their inside
// part; the running timer counts up to now.
export default function summarize(entries: Entry[], options: Options) {
  const from = options.from.getTime()
  const to = options.to.getTime()
  const now = Date.now()
  const starts = getBuckets(options.from, options.to, options.bucket).map(
    (start) => start.getTime()
  )
  const series = starts.map(() => 0)
  const projects = new Map<
    string,
    Entry['project'] & { clientName: string; ms: number }
  >()
  const clients = new Map<string, Entry['client'] & { ms: number }>()
  const days = new Set<string>()
  let total = 0
  let entryCount = 0

  for (const entry of entries) {
    const start = Math.max(entry.startedAt.getTime(), from)
    const end = Math.min(entry.endedAt?.getTime() ?? now, to)

    if (end <= start) {
      continue
    }

    const ms = end - start
    const project = projects.get(entry.project.id) ?? {
      ...entry.project,
      clientName: entry.client.name,
      ms: 0
    }
    const client = clients.get(entry.client.id) ?? { ...entry.client, ms: 0 }

    total += ms
    entryCount += 1
    project.ms += ms
    client.ms += ms
    projects.set(project.id, project)
    clients.set(client.id, client)
    days.add(format(new TZDate(start, TIME.zone), 'yyyy-MM-dd'))

    for (let index = 0; index < starts.length; index++) {
      const bucketStart = starts[index]!
      const bucketEnd = starts[index + 1] ?? to

      if (bucketEnd <= start) {
        continue
      }

      if (bucketStart >= end) {
        break
      }

      series[index]! += Math.min(end, bucketEnd) - Math.max(start, bucketStart)
    }
  }

  const toSeconds = (ms: number) => Math.floor(ms / 1000)
  const toShare = (ms: number) => (total > 0 ? ms / total : 0)

  return {
    from: options.from,
    to: options.to,
    seconds: toSeconds(total),
    entryCount,
    activeDays: days.size,
    projects: [...projects.values()]
      .sort((a, b) => b.ms - a.ms)
      .map(({ ms, ...project }) => ({
        ...project,
        seconds: toSeconds(ms),
        share: toShare(ms)
      })),
    clients: [...clients.values()]
      .sort((a, b) => b.ms - a.ms)
      .map(({ ms, ...client }) => ({
        ...client,
        seconds: toSeconds(ms),
        share: toShare(ms)
      })),
    series: starts.map((start, index) => ({
      start: new Date(start),
      seconds: toSeconds(series[index]!)
    }))
  }
}
