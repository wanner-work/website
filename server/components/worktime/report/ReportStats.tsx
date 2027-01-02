import { Text, View } from '@react-pdf/renderer'
import formatDuration from '@/methods/worktime/format/formatDuration'
import formatHours from '@/methods/worktime/format/formatHours'
import type ReportData from '../../../interfaces/worktime/ReportData'
import createReportStyles from '../../../methods/worktime/reports/createReportStyles'

const REPORT = createReportStyles()

interface Props {
  summary: ReportData['summary']
}

export default function ReportStats({ summary }: Props) {
  return (
    <View style={REPORT.stats}>
      <View style={REPORT.statTotal}>
        <Text style={REPORT.statLabel}>Total</Text>
        <Text style={REPORT.figure}>{formatDuration(summary.seconds)} h</Text>
        <Text style={REPORT.decimalHours}>
          {formatHours(summary.seconds)} Stunden dezimal
        </Text>
      </View>
      <View style={REPORT.stat}>
        <Text style={REPORT.statLabel}>Einträge</Text>
        <Text style={REPORT.statValue}>{summary.entryCount}</Text>
      </View>
      <View style={REPORT.stat}>
        <Text style={REPORT.statLabel}>Arbeitstage</Text>
        <Text style={REPORT.statValue}>{summary.activeDays}</Text>
      </View>
      <View style={REPORT.stat}>
        <Text style={REPORT.statLabel}>Projekte</Text>
        <Text style={REPORT.statValue}>{summary.projects.length}</Text>
      </View>
    </View>
  )
}
