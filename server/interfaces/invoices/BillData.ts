import type Sender from '@/interfaces/invoices/Sender'
import type Bill from '../../types/invoices/Bill'

// What the PDF of an invoice shows.
export default interface BillData {
  bill: Bill
  sender: Sender
}
