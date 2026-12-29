import { useQuery } from '@tanstack/react-query'
import { UserPlus } from 'lucide-react'
import { useEffect, useState } from 'react'
import authClient from '@/api/authClient'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/admin/ui/Button'
import Empty from '@/components/admin/ui/Empty'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import ListSkeleton from '@/components/admin/ui/ListSkeleton'
import PageHeader from '@/components/admin/ui/PageHeader'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import APPS from '@/constants/APPS'
import SITE from '@/constants/SITE'
import usersQuery from '@/methods/worktime/queries/usersQuery'
import type UserItem from '@/types/users/UserItem'
import UserDialog from './UserDialog'
import UserRow from './UserRow'

// The Users app: the accounts of the admin. There is no public sign-up, so
// every account after the first is created here.
export default function UsersPage() {
  const session = authClient.useSession()
  const users = useQuery(usersQuery())
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<UserItem>()

  useEffect(() => {
    document.title = `Users · ${SITE.name}`
  }, [])

  const openCreate = () => {
    setEditing(undefined)
    setDialogOpen(true)
  }

  const openEdit = (user: UserItem) => {
    setEditing(user)
    setDialogOpen(true)
  }

  return (
    <div className="flex flex-col gap-10 px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        title="Users"
        info={
          <InfoTip label="Users">
            The people who can sign in to the admin. There is no sign-up: every
            account is created here.
          </InfoTip>
        }
      >
        <Button variant="primary" onClick={openCreate}>
          <UserPlus /> Add user
        </Button>
      </PageHeader>
      <div className="border-b border-line">
        <SettingsSection title="People">
          {users.isPending ? (
            <ListSkeleton rows={2} />
          ) : users.data?.length ? (
            <List>
              {users.data.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  self={user.id === session.data?.user.id}
                  onEdit={() => openEdit(user)}
                />
              ))}
            </List>
          ) : (
            <Empty title="No accounts yet." />
          )}
        </SettingsSection>
        <SettingsSection
          title="Access"
          info={
            <InfoTip label="Access">
              Which apps a user can open. For now every account opens every app.
            </InfoTip>
          }
        >
          <List>
            {APPS.items.map((app) => (
              <ListItem key={app.id} title={app.name} aside="All users" />
            ))}
          </List>
        </SettingsSection>
      </div>
      <UserDialog
        open={dialogOpen}
        user={editing}
        self={Boolean(editing) && editing?.id === session.data?.user.id}
        onClose={() => setDialogOpen(false)}
      />
    </div>
  )
}
