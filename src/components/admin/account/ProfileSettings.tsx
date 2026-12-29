import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/admin/ui/Button'

export default function ProfileSettings() {
  const session = authClient.useSession()
  const navigate = useNavigate()
  const [signingOut, setSigningOut] = useState(false)
  const user = session.data?.user

  const signOut = async () => {
    setSigningOut(true)
    await authClient.signOut()
    queryClient.clear()
    await navigate({ to: '/admin/login' })
  }

  return (
    <SettingsSection
      title="Profile"
      action={
        <Button size="sm" pending={signingOut} onClick={() => void signOut()}>
          Sign out
        </Button>
      }
    >
      <SettingsRow label="Name">
        <span className="text-sm text-muted">{user?.name}</span>
      </SettingsRow>
      <SettingsRow label="Username">
        <span className="text-sm text-muted">
          {user?.displayUsername ?? user?.username}
        </span>
      </SettingsRow>
      <SettingsRow label="E-mail">
        <span className="text-sm text-muted">{user?.email}</span>
      </SettingsRow>
    </SettingsSection>
  )
}
