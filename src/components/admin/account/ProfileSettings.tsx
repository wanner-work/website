import { useNavigate } from '@tanstack/react-router'
import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/worktime/ui/Button'

export default function ProfileSettings() {
  const session = authClient.useSession()
  const navigate = useNavigate()
  const user = session.data?.user

  return (
    <SettingsSection
      title="Profile"
      description="The one account of this admin. Sign-up is closed."
      action={
        <Button
          size="sm"
          onClick={async () => {
            await authClient.signOut()
            queryClient.clear()
            await navigate({ to: '/admin/login' })
          }}
        >
          Sign out
        </Button>
      }
    >
      <SettingsRow label="Name">
        <span className="text-sm text-muted">{user?.name}</span>
      </SettingsRow>
      <SettingsRow label="Username">
        <span className="font-mono text-meta text-muted">
          {user?.displayUsername ?? user?.username}
        </span>
      </SettingsRow>
      <SettingsRow label="E-mail">
        <span className="text-sm text-muted">{user?.email}</span>
      </SettingsRow>
    </SettingsSection>
  )
}
