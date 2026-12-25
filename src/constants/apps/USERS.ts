import UsersPreview from '@/components/users/UsersPreview'
import type AdminApp from '@/interfaces/admin/AdminApp'

const USERS: AdminApp = {
  id: 'users',
  name: 'Users',
  to: '/admin/users',
  summary:
    'The accounts of the admin: create people, change their details and passwords, remove them.',
  language: 'English',
  preview: UsersPreview
}

export default USERS
