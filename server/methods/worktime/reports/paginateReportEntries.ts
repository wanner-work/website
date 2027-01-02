import getAddressLines from '@/methods/clients/getAddressLines'
import formatDate from '@/methods/worktime/format/formatDate'
import type ReportData from '../../../interfaces/worktime/ReportData'
import type Entry from '../../../types/worktime/Entry'

interface Page {
  front: boolean
  firstEntries: boolean
  entries: Entry[]
}

// Rough heights in points for the A4 report layout. They keep every explicit
// page comfortably under the page height, so a long report (all entries)
// never wraps a single react-pdf page hundreds of times.
const CONTENT = 842 - 48 - 64
const SAFETY = 30
const HEADING = 64
const DAY_HEADER = 28.6
const LINE = 12.6
const ROW_PADDING = 10.5
const CHAR = 5

// Splits the entries of the report across explicit pages: the first page
// carries the header, summary and projects (and as many entries as fit),
// the following pages carry the remaining entries with a repeated footer.
export default function paginateReportEntries(data: ReportData): Page[] {
  const lines = (text: string, width: number) =>
    Math.max(1, Math.ceil(text.length / Math.floor(width / CHAR)))

  const rowHeight = (entry: Entry, showPerson: boolean) => {
    const project = lines(entry.project.name, showPerson ? 112 : 152)
    const description = lines(entry.description || '–', showPerson ? 159 : 209)
    const person = showPerson ? lines(entry.user.name, 82) : 1

    return Math.max(project, description, person) * LINE + ROW_PADDING
  }

  const frontHeight = (data: ReportData) => {
    const sender = [
      data.settings.senderName,
      ...data.settings.senderAddress.split('\n'),
      data.settings.senderEmail,
      data.settings.senderWebsite
    ].filter((line) => line.trim()).length
    let height = Math.max(18, sender * 11.2)

    if (data.client) {
      const address = getAddressLines(data.client).length

      height += 40 + Math.max(56, 13.8 + 14 + address * LINE)
    }

    height += 24 + 28.8 + 4 + 14
    height += 20 + 70

    if (data.summary.projects.length > 0) {
      height += 24 + 15.4 + 6 + 19

      for (const project of data.summary.projects) {
        const row =
          Math.max(lines(project.name, 183), lines(project.clientName, 152)) *
            LINE +
          ROW_PADDING

        height += row
      }

      height += 24.6
    }

    return height
  }

  const entries = data.entries
  const showPerson = data.people.length > 1

  if (entries.length === 0) {
    return [{ front: true, firstEntries: false, entries: [] }]
  }

  const front = frontHeight(data)
  const frontBudget = CONTENT - SAFETY - front - HEADING
  const pages: Page[] = [{ front: true, firstEntries: false, entries: [] }]
  let cursor = 0
  let firstEntries = true

  if (frontBudget >= 70) {
    let used = 0
    let day: string | undefined
    const chunk: Entry[] = []

    while (cursor < entries.length) {
      const entry = entries[cursor]!
      const key = formatDate(entry.startedAt, 'yyyy-MM-dd')
      const add = (key === day ? 0 : DAY_HEADER) + rowHeight(entry, showPerson)

      if (chunk.length > 0 && used + add > frontBudget) {
        break
      }

      chunk.push(entry)
      used += add
      day = key
      cursor++
    }

    pages[0]!.entries = chunk
    pages[0]!.firstEntries = true
    firstEntries = false
  }

  while (cursor < entries.length) {
    const budget = CONTENT - SAFETY - (firstEntries ? HEADING : 0)
    const chunk: Entry[] = []
    let used = 0
    let day: string | undefined

    while (cursor < entries.length) {
      const entry = entries[cursor]!
      const key = formatDate(entry.startedAt, 'yyyy-MM-dd')
      const add = (key === day ? 0 : DAY_HEADER) + rowHeight(entry, showPerson)

      if (chunk.length > 0 && used + add > budget) {
        break
      }

      chunk.push(entry)
      used += add
      day = key
      cursor++
    }

    pages.push({ front: false, firstEntries, entries: chunk })
    firstEntries = false
  }

  return pages
}
