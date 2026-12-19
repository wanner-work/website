import { Text, View } from '@react-pdf/renderer'
import PALETTE from '@/constants/worktime/PALETTE'
import formatDuration from '@/methods/worktime/format/formatDuration'
import formatHours from '@/methods/worktime/format/formatHours'
import type ReportData from '../../interfaces/ReportData'
import createReportStyles from '../../methods/reports/createReportStyles'

const REPORT = createReportStyles()

interface Props {
  summary: ReportData['summary']
}

export default function ReportProjects({ summary }: Props) {
  if (summary.projects.length === 0) {
    return null
  }

  return (
    <View style={REPORT.section}>
      <Text style={REPORT.sectionTitle}>Übersicht nach Projekt</Text>
      <View style={REPORT.head}>
        <Text style={REPORT.columnName}>Projekt</Text>
        <Text style={REPORT.columnProject}>Kunde</Text>
        <Text style={REPORT.columnHours}>Stunden</Text>
        <Text style={REPORT.columnHours}>Dezimal</Text>
        <Text style={REPORT.columnShare}>Anteil</Text>
      </View>
      {summary.projects.map((project) => (
        <View key={project.id} style={REPORT.row} wrap={false}>
          <View style={REPORT.columnName}>
            <View
              style={{
                ...REPORT.dot,
                backgroundColor: PALETTE[project.color].hex
              }}
            />
            <Text>{project.name}</Text>
          </View>
          <Text style={REPORT.columnProject}>{project.clientName}</Text>
          <Text style={REPORT.columnHours}>
            {formatDuration(project.seconds)}
          </Text>
          <Text style={REPORT.columnHours}>{formatHours(project.seconds)}</Text>
          <Text style={REPORT.columnShare}>
            {Math.round(project.share * 100)}%
          </Text>
        </View>
      ))}
      <View style={REPORT.total}>
        <Text>Total {formatDuration(summary.seconds)} h</Text>
      </View>
    </View>
  )
}
