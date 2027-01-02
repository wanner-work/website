import { Document, Page, Text, View } from '@react-pdf/renderer'
import BILL from '@/constants/invoices/BILL'
import getAddressLines from '@/methods/clients/getAddressLines'
import formatDay from '@/methods/invoices/format/formatDay'
import type BillData from '../../../interfaces/invoices/BillData'
import createBillStyles from '../../../methods/invoices/pdf/createBillStyles'
import createReference from '../../../methods/invoices/qr/createReference'
import PdfHeader from '../../pdf/PdfHeader'
import BillPositions from './BillPositions'
import BillText from './BillText'
import PaymentSlip from './PaymentSlip'

const PDF = createBillStyles()

interface Props {
  data: BillData
}

// An invoice: who, what and how much, and on the last page the payment part.
// A draft has no number, so it is marked and comes without a payment part.
export default function BillDocument({ data }: Props) {
  const { bill, sender } = data
  const issued = bill.status !== 'draft' && bill.number
  const heading = `${BILL.headings[bill.kind]} ${issued || '(Entwurf)'}`

  return (
    <Document
      title={heading}
      subject={bill.title}
      author={sender.name}
      creator="invoices · wanner.work"
      language="de-CH"
    >
      <Page size="A4" style={PDF.page}>
        <PdfHeader
          compact
          sender={[
            sender.name,
            ...getAddressLines(sender),
            sender.email,
            sender.website
          ]}
          recipient={{
            name: bill.recipient.name,
            lines: getAddressLines(bill.recipient)
          }}
        />
        <View style={PDF.info}>
          {bill.number && (
            <View>
              <Text style={PDF.infoLabel}>Rechnungsnummer</Text>
              <Text style={PDF.infoValue}>{bill.number}</Text>
            </View>
          )}
          <View>
            <Text style={PDF.infoLabel}>Datum</Text>
            <Text style={PDF.infoValue}>
              {formatDay(bill.issuedOn, 'dd.MM.yyyy')}
            </Text>
          </View>
          <View>
            <Text style={PDF.infoLabel}>Zahlbar bis</Text>
            <Text style={PDF.infoValue}>
              {formatDay(bill.dueOn, 'dd.MM.yyyy')}
            </Text>
          </View>
        </View>
        <Text style={PDF.title}>{heading}</Text>
        <Text style={PDF.subtitle}>{bill.title}</Text>
        <BillText text={bill.text} />
        <BillPositions bill={bill} />
        {bill.note !== '' && <Text style={PDF.note}>{bill.note}</Text>}
        <View style={PDF.footer} fixed>
          <Text
            render={({ pageNumber, totalPages }) =>
              issued && pageNumber === totalPages
                ? ''
                : [sender.name, heading, formatDay(bill.issuedOn)].join(' · ')
            }
          />
          <Text
            render={({ pageNumber, totalPages }) =>
              issued && pageNumber === totalPages
                ? ''
                : `Seite ${pageNumber} von ${totalPages}`
            }
          />
        </View>
        {issued && (
          <View style={{ marginTop: 'auto' }} wrap={false}>
            <View style={PDF.gap}>
              <Text
                render={({ pageNumber, totalPages }) =>
                  totalPages > 1 ? `Seite ${pageNumber} von ${totalPages}` : ''
                }
              />
            </View>
            <View style={PDF.slip}>
              <PaymentSlip
                payment={{
                  iban: sender.iban,
                  creditor: sender,
                  debtor: bill.recipient,
                  amount: bill.total,
                  reference: createReference(issued),
                  message: heading
                }}
              />
            </View>
          </View>
        )}
      </Page>
    </Document>
  )
}
