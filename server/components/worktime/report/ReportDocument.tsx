import { Document, Page, Text, View } from '@react-pdf/renderer'
import formatDate from '@/methods/worktime/format/formatDate'
import type ReportData from '../../../interfaces/worktime/ReportData'
import createReportStyles from '../../../methods/worktime/reports/createReportStyles'
import paginateReportEntries from '../../../methods/worktime/reports/paginateReportEntries'
import ReportEntries from './ReportEntries'
import ReportHeader from './ReportHeader'
import ReportProjects from './ReportProjects'
import ReportStats from './ReportStats'

const REPORT = createReportStyles()

interface Props {
  data: ReportData
}

export default function ReportDocument({ data }: Props) {
  const period = `${formatDate(data.summary.from, 'd. MMMM yyyy')} – ${formatDate(
    data.summary.to.getTime() - 1,
    'd. MMMM yyyy'
  )}`
  const pages = paginateReportEntries(data)
  const showPerson = data.people.length > 1
  const footer = () => (
    <View style={REPORT.footer} fixed>
      <Text>
        {data.settings.senderName} · {data.settings.senderWebsite} · Erstellt am{' '}
        {formatDate(data.createdAt, 'd. MMMM yyyy, HH:mm')}
      </Text>
      <Text
        render={({ pageNumber, totalPages }) =>
          `Seite ${pageNumber} von ${totalPages}`
        }
      />
    </View>
  )

  return (
    <Document
      title={`Stundenrapport ${data.client?.name ?? ''} ${period}`.trim()}
      author={data.settings.senderName}
      creator="worktime · wanner.work"
      language="de-CH"
    >
      {pages.map((page, index) => (
        <Page key={index} size="A4" style={REPORT.page}>
          {page.front && (
            <>
              <ReportHeader data={data} />
              <Text style={REPORT.title}>Stundenrapport</Text>
              <Text style={REPORT.subtitle}>
                {data.people.length === 1
                  ? `${period} · ${data.people[0]}`
                  : period}
              </Text>
              <ReportStats summary={data.summary} />
              <ReportProjects summary={data.summary} />
            </>
          )}
          {page.entries.length > 0 && (
            <ReportEntries
              entries={page.entries}
              showPerson={showPerson}
              first={page.firstEntries}
            />
          )}
          {footer()}
        </Page>
      ))}
    </Document>
  )
}
