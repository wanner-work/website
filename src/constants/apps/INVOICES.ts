import type AdminApp from '@/interfaces/admin/AdminApp'

const INVOICES: AdminApp = {
  id: 'invoices',
  name: 'Invoices',
  to: '/admin/invoices',
  summary:
    'Invoices and repayments of expenses, as a PDF with the payment part of a Swiss QR-bill.',
  language: 'German'
}

export default INVOICES
