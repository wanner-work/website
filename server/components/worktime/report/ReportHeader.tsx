import { Path, Svg, Text, View } from '@react-pdf/renderer'
import LOGO from '@/constants/LOGO'
import REPORT_COLORS from '../../../constants/worktime/REPORT_COLORS'
import type ReportData from '../../../interfaces/worktime/ReportData'
import createReportStyles from '../../../methods/worktime/reports/createReportStyles'

const REPORT = createReportStyles()

interface Props {
  data: ReportData
}

export default function ReportHeader({ data }: Props) {
  const sender = [
    data.settings.senderName,
    ...data.settings.senderAddress.split('\n'),
    data.settings.senderEmail,
    data.settings.senderWebsite
  ].filter((line) => line.trim())

  return (
    <>
      <View style={REPORT.header}>
        <View style={REPORT.brand}>
          <Svg width={30} height={18} viewBox={LOGO.viewBox}>
            {[LOGO.first, LOGO.second, LOGO.flag].map((path) => (
              <Path key={path} d={path} fill={REPORT_COLORS.ink} />
            ))}
          </Svg>
        </View>
        <View style={REPORT.sender}>
          {sender.map((line, index) => (
            <Text key={`${index}-${line}`}>{line}</Text>
          ))}
        </View>
      </View>
      {data.client && (
        <View style={REPORT.recipient}>
          <Text style={REPORT.label}>Für</Text>
          <Text style={REPORT.recipientName}>{data.client.name}</Text>
          {data.client.address
            .split('\n')
            .filter((line) => line.trim())
            .map((line, index) => (
              <Text key={`${index}-${line}`}>{line}</Text>
            ))}
        </View>
      )}
    </>
  )
}
