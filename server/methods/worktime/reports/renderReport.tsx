import { resolve } from 'node:path'
import { Font, renderToBuffer } from '@react-pdf/renderer'
import ReportDocument from '../../../components/worktime/report/ReportDocument'
import type ReportData from '../../../interfaces/worktime/ReportData'

const fonts = resolve('node_modules/@fontsource/geist/files')

Font.register({
  family: 'Geist',
  fonts: [400, 500, 600].map((fontWeight) => ({
    src: resolve(fonts, `geist-latin-${fontWeight}-normal.woff`),
    fontWeight
  }))
})
Font.registerHyphenationCallback((word) => [word])

// Renders the report as PDF bytes.
export default async function renderReport(data: ReportData) {
  return renderToBuffer(<ReportDocument data={data} />)
}
