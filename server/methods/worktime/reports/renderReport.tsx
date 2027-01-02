import { renderToBuffer } from '@react-pdf/renderer'
import ReportDocument from '../../../components/worktime/report/ReportDocument'
import type ReportData from '../../../interfaces/worktime/ReportData'
import registerPdfFonts from '../../pdf/registerPdfFonts'

registerPdfFonts()

// Renders the report as PDF bytes.
export default async function renderReport(data: ReportData) {
  return renderToBuffer(<ReportDocument data={data} />)
}
