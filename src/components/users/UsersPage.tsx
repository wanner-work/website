import { useQuery } from '@tanstack/react-query'
import { UserPlus } from 'lucide-react'
import { useEffect, useState } from 'react'
import authClient from '@/api/authClient'
import orpc from '@/api/orpc'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/admin/ui/Button'
import APPS from '@/constants/APPS'
import SITE from '@/constants/SITE'
import UserForm from './UserForm'
import UserRow from './UserRow'

// The Users app: the accounts of the admin. There is no public sign-up, so
// every account after the first is created here.
export default function UsersPage() {
  const session = authClient.useSession()
  const users = useQuery(orpc.users.list.queryOptions())
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    document.title = `Users · ${SITE.name}`
  }, [])

  return (
    <>
      <header className="px-4 pt-14 pb-12 md:px-6 md:pt-20 md:pb-16">
        <p className="font-mono text-meta text-muted">Admin</p>
        <h1 className="mt-4 text-display font-medium text-balance motion-safe:animate-rise md:text-title">
          Users
        </h1>
        <p className="mt-5 max-w-xl text-lead text-pretty text-muted motion-safe:animate-rise-late">
          The people who can sign in to the admin. There is no sign-up: every
          account is created here.
        </p>
      </header>
      <div className="border-b border-line px-4 md:px-6">
        <SettingsSection
          title="People"
          description="Create accounts, change their details, set a new password or remove them. Your own password is changed under Account."
          action={
            !adding && (
              <Button size="sm" onClick={() => setAdding(true)}>
                <UserPlus /> Add user
              </Button>
            )
          }
        >
          {adding && <UserForm onDone={() => setAdding(false)} />}
          {session.data &&
            users.data?.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                self={user.id === session.data?.user.id}
              />
            ))}
        </SettingsSection>
        <SettingsSection
          title="Access"
          description="Which apps a user can open. For now every account opens every app."
        >
          {APPS.items.map((app) => (
            <SettingsRow
              key={app.id}
              label={app.name}
              description={app.summary}
            >
              <span className="font-mono text-meta text-muted">All users</span>
            </SettingsRow>
          ))}
        </SettingsSection>
      </div>
    </>
  )
}
