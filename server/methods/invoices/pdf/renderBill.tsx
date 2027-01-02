import { Font, renderToBuffer } from '@react-pdf/renderer'
import arimo400 from 'bytes:../../../../node_modules/@fontsource/arimo/files/arimo-latin-400-normal.woff'
import arimo700 from 'bytes:../../../../node_modules/@fontsource/arimo/files/arimo-latin-700-normal.woff'
import arimoExtended400 from 'bytes:../../../../node_modules/@fontsource/arimo/files/arimo-latin-ext-400-normal.woff'
import arimoExtended700 from 'bytes:../../../../node_modules/@fontsource/arimo/files/arimo-latin-ext-700-normal.woff'
import BillDocument from '../../../components/invoices/pdf/BillDocument'
import type BillData from '../../../interfaces/invoices/BillData'
import registerPdfFonts from '../../pdf/registerPdfFonts'

registerPdfFonts()

// The payment part allows only Arial, Helvetica, Frutiger and Liberation
// Sans. Arimo is the design Liberation Sans is made from.
for (const [family, regular, bold] of [
  ['Liberation Sans', arimo400, arimo700],
  ['Liberation Sans Extended', arimoExtended400, arimoExtended700]
] as const) {
  Font.register({
    family,
    fonts: [
      {
        src: `data:font/woff;base64,${Buffer.from(regular).toString('base64')}`,
        fontWeight: 400
      },
      {
        src: `data:font/woff;base64,${Buffer.from(bold).toString('base64')}`,
        fontWeight: 700
      }
    ]
  })
}

// Renders an invoice as PDF bytes.
export default async function renderBill(data: BillData) {
  return renderToBuffer(<BillDocument data={data} />)
}
