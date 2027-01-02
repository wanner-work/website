import getAddressLines from '@/methods/clients/getAddressLines'
import type ReportData from '../../../interfaces/worktime/ReportData'
import PdfHeader from '../../pdf/PdfHeader'

interface Props {
  data: ReportData
}

export default function ReportHeader({ data }: Props) {
  const { settings, client } = data

  return (
    <PdfHeader
      compact
      sender={[
        settings.senderName,
        ...settings.senderAddress.split('\n'),
        settings.senderEmail,
        settings.senderWebsite
      ]}
      recipient={
        client
          ? { name: client.name, lines: getAddressLines(client) }
          : undefined
      }
    />
  )
}
