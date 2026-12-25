import { Font, renderToBuffer } from '@react-pdf/renderer'
import geist400 from 'bytes:../../../../node_modules/@fontsource/geist/files/geist-latin-400-normal.woff'
import geist500 from 'bytes:../../../../node_modules/@fontsource/geist/files/geist-latin-500-normal.woff'
import geist600 from 'bytes:../../../../node_modules/@fontsource/geist/files/geist-latin-600-normal.woff'
import ReportDocument from '../../../components/worktime/report/ReportDocument'
import type ReportData from '../../../interfaces/worktime/ReportData'

// The fonts are inlined into the server bundle (`bytes:`) and handed to
// react-pdf as data URLs: the deployed function has no node_modules of
// @fontsource to read them from.
Font.register({
  family: 'Geist',
  fonts: (
    [
      [400, geist400],
      [500, geist500],
      [600, geist600]
    ] as const
  ).map(([fontWeight, bytes]) => ({
    src: `data:font/woff;base64,${Buffer.from(bytes).toString('base64')}`,
    fontWeight
  }))
})
Font.registerHyphenationCallback((word) => [word])

// Renders the report as PDF bytes.
export default async function renderReport(data: ReportData) {
  return renderToBuffer(<ReportDocument data={data} />)
}
