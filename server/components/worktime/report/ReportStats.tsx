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
      <View style={REPORT.statFirst}>
        <Text style={REPORT.label}>Total</Text>
        <Text style={REPORT.statValue}>
          {formatDuration(summary.seconds)} h
        </Text>
        <Text style={REPORT.muted}>
          {formatHours(summary.seconds)} Stunden dezimal
        </Text>
      </View>
      <View style={REPORT.stat}>
        <Text style={REPORT.label}>Einträge</Text>
        <Text style={REPORT.statValue}>{summary.entryCount}</Text>
      </View>
      <View style={REPORT.stat}>
        <Text style={REPORT.label}>Arbeitstage</Text>
        <Text style={REPORT.statValue}>{summary.activeDays}</Text>
      </View>
      <View style={REPORT.stat}>
        <Text style={REPORT.label}>Projekte</Text>
        <Text style={REPORT.statValue}>{summary.projects.length}</Text>
      </View>
    </View>
  )
}
