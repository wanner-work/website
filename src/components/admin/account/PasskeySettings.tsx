import { useQuery } from '@tanstack/react-query'
import { KeyRound } from 'lucide-react'
import { useState } from 'react'
import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import AuthError from '@/components/admin/auth/AuthError'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/worktime/ui/Button'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'
import formatAdminDate from '@/methods/admin/formatAdminDate'

// Passkeys of the account: sign in with Touch ID, a phone or a security key.
export default function PasskeySettings() {
  const [error, setError] = useState<string>()
  const passkeys = useQuery({
    queryKey: AUTH_QUERIES.passkeys,
    queryFn: async () =>
      (await authClient.passkey.listUserPasskeys()).data ?? []
  })

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: AUTH_QUERIES.passkeys })

  return (
    <SettingsSection
      title="Passkeys"
      description="Sign in without a password, with Touch ID, your phone or a security key."
      action={
        <Button
          size="sm"
          onClick={async () => {
            setError(undefined)

            const result = await authClient.passkey.addPasskey()

            if (result?.error) {
              setError(result.error.message ?? 'Adding the passkey failed.')
            }

            await refresh()
          }}
        >
          <KeyRound /> Add passkey
        </Button>
      }
    >
      {error && (
        <div className="pb-5">
          <AuthError>{error}</AuthError>
        </div>
      )}
      {passkeys.data?.length === 0 && (
        <p className="text-sm text-muted">No passkeys yet.</p>
      )}
      {passkeys.data?.map((passkey) => (
        <SettingsRow
          key={passkey.id}
          label={passkey.name || 'Passkey'}
          description={
            passkey.createdAt
              ? `Added ${formatAdminDate(passkey.createdAt)}`
              : undefined
          }
        >
          <Button
            size="sm"
            variant="ghost"
            onClick={async () => {
              await authClient.passkey.deletePasskey({ id: passkey.id })
              await refresh()
            }}
          >
            Remove
          </Button>
        </SettingsRow>
      ))}
    </SettingsSection>
  )
}
