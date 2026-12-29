import { Text, View } from '@react-pdf/renderer'
import formatDate from '@/methods/worktime/format/formatDate'
import formatDuration from '@/methods/worktime/format/formatDuration'
import createReportStyles from '../../../methods/worktime/reports/createReportStyles'
import type Entry from '../../../types/worktime/Entry'

const REPORT = createReportStyles()

interface Props {
  entries: Entry[]
  // A column with the person, when the report covers more than one.
  showPerson?: boolean
  // Shows the section title and column headings on the first entries page.
  first?: boolean
}

export default function ReportEntries({
  entries,
  showPerson,
  first = true
}: Props) {
  const days = Map.groupBy(entries, (entry) =>
    formatDate(entry.startedAt, 'yyyy-MM-dd')
  )

  if (entries.length === 0) {
    return (
      <View style={REPORT.section}>
        <Text style={REPORT.muted}>
          Im gewählten Zeitraum wurde keine Zeit erfasst.
        </Text>
      </View>
    )
  }

  return (
    <View style={first ? REPORT.section : undefined}>
      {first && (
        <>
          <Text style={REPORT.sectionTitle}>Einträge</Text>
          <View style={REPORT.head}>
            <Text
              style={
                showPerson ? REPORT.columnProjectNarrow : REPORT.columnProject
              }
            >
              Projekt
            </Text>
            <Text style={REPORT.columnDescription}>Beschreibung</Text>
            {showPerson && <Text style={REPORT.columnPerson}>Person</Text>}
            <Text style={REPORT.columnTime}>Zeit</Text>
            <Text style={REPORT.columnHours}>Dauer</Text>
          </View>
        </>
      )}
      {[...days.values()].map((day) => (
        <View key={day[0]!.id} wrap={false}>
          <View style={REPORT.day}>
            <Text>{formatDate(day[0]!.startedAt, 'EEEE, d. MMMM yyyy')}</Text>
            <Text>
              {formatDuration(
                day.reduce((sum, entry) => sum + entry.seconds, 0)
              )}
            </Text>
          </View>
          {day.map((entry) => (
            <View key={entry.id} style={REPORT.row} wrap={false}>
              <View
                style={
                  showPerson ? REPORT.columnProjectNarrow : REPORT.columnProject
                }
              >
                <Text>{entry.project.name}</Text>
              </View>
              <Text style={REPORT.columnDescription}>
                {entry.description || '–'}
              </Text>
              {showPerson && (
                <Text style={REPORT.columnPerson}>{entry.user.name}</Text>
              )}
              <Text style={REPORT.columnTime}>
                {formatDate(entry.startedAt, 'HH:mm')}–
                {entry.endedAt ? formatDate(entry.endedAt, 'HH:mm') : ''}
              </Text>
              <Text style={REPORT.columnHours}>
                {formatDuration(entry.seconds)}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  )
}
