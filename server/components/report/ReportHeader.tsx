import { Path, Svg, Text, View } from '@react-pdf/renderer'
import LOGO from '@/constants/LOGO'
import REPORT_COLORS from '../../constants/REPORT_COLORS'
import type ReportData from '../../interfaces/ReportData'
import createReportStyles from '../../methods/reports/createReportStyles'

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
          <Svg
            width={30}
            height={18}
            viewBox={`0 0 ${LOGO.width} ${LOGO.height}`}
          >
            {LOGO.paths.map((path) => (
              <Path key={path} d={path} fill={REPORT_COLORS.ink} />
            ))}
          </Svg>
          <Text style={REPORT.brandName}>wanner.work</Text>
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
