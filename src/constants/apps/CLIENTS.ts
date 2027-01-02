import type AdminApp from '@/interfaces/admin/AdminApp'

const CLIENTS: AdminApp = {
  id: 'clients',
  name: 'Clients',
  to: '/admin/clients',
  summary:
    'Clients with their address and projects, in one place for time tracking and invoices.',
  language: 'German'
}

export default CLIENTS
