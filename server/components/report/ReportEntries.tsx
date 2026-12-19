import { Text, View } from '@react-pdf/renderer'
import PALETTE from '@/constants/worktime/PALETTE'
import formatDate from '@/methods/worktime/format/formatDate'
import formatDuration from '@/methods/worktime/format/formatDuration'
import createReportStyles from '../../methods/reports/createReportStyles'
import type Entry from '../../types/Entry'

const REPORT = createReportStyles()

interface Props {
  entries: Entry[]
}

export default function ReportEntries({ entries }: Props) {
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
    <View style={REPORT.section}>
      <Text style={REPORT.sectionTitle}>Einträge</Text>
      <View style={REPORT.head}>
        <Text style={REPORT.columnProject}>Projekt</Text>
        <Text style={REPORT.columnDescription}>Beschreibung</Text>
        <Text style={REPORT.columnTime}>Zeit</Text>
        <Text style={REPORT.columnHours}>Dauer</Text>
      </View>
      {[...days.values()].map((day) => (
        <View key={day[0]!.id}>
          <View style={REPORT.day} wrap={false} minPresenceAhead={24}>
            <Text>{formatDate(day[0]!.startedAt, 'EEEE, d. MMMM yyyy')}</Text>
            <Text>
              {formatDuration(
                day.reduce((sum, entry) => sum + entry.seconds, 0)
              )}
            </Text>
          </View>
          {day.map((entry) => (
            <View key={entry.id} style={REPORT.row} wrap={false}>
              <View style={REPORT.columnProject}>
                <View
                  style={{
                    ...REPORT.dot,
                    backgroundColor: PALETTE[entry.project.color].hex
                  }}
                />
                <Text>{entry.project.name}</Text>
              </View>
              <Text style={REPORT.columnDescription}>
                {entry.description || '–'}
              </Text>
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
