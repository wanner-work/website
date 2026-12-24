import type summarize from '../methods/reports/summarize'
import type getSettings from '../methods/settings/getSettings'
import type Entry from '../types/Entry'

export default interface ReportData {
  settings: Awaited<ReturnType<typeof getSettings>>
  client: { name: string; address: string } | null
  summary: ReturnType<typeof summarize>
  entries: Entry[]
  // Names of the people whose entries are in the report.
  people: string[]
  createdAt: Date
}
