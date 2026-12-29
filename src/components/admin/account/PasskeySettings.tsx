import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import authClient from '@/api/authClient'
import queryClient from '@/api/queryClient'
import AuthError from '@/components/admin/auth/AuthError'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/admin/ui/Button'
import AlertDialog from '@/components/admin/ui/dialog/AlertDialog'
import AlertDialogAction from '@/components/admin/ui/dialog/AlertDialogAction'
import AlertDialogCancel from '@/components/admin/ui/dialog/AlertDialogCancel'
import AlertDialogContent from '@/components/admin/ui/dialog/AlertDialogContent'
import AlertDialogFooter from '@/components/admin/ui/dialog/AlertDialogFooter'
import AlertDialogHeader from '@/components/admin/ui/dialog/AlertDialogHeader'
import AlertDialogTitle from '@/components/admin/ui/dialog/AlertDialogTitle'
import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import AUTH_QUERIES from '@/constants/AUTH_QUERIES'

// Passkeys of the account: sign in with Touch ID, a phone or a security key.
export default function PasskeySettings() {
  const [error, setError] = useState<string>()
  const [adding, setAdding] = useState(false)
  const [removing, setRemoving] = useState<{ id: string }>()
  const [removingPending, setRemovingPending] = useState(false)
  const passkeys = useQuery({
    queryKey: AUTH_QUERIES.passkeys,
    queryFn: async () =>
      (await authClient.passkey.listUserPasskeys()).data ?? []
  })

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: AUTH_QUERIES.passkeys })

  const add = async () => {
    setError(undefined)
    setAdding(true)

    const result = await authClient.passkey.addPasskey()

    if (result?.error) {
      setError(result.error.message ?? 'Adding the passkey failed.')
    }

    setAdding(false)
    await refresh()
  }

  const remove = async () => {
    if (!removing) {
      return
    }

    setError(undefined)
    setRemovingPending(true)

    const result = await authClient.passkey.deletePasskey({ id: removing.id })

    setRemovingPending(false)

    if (result?.error) {
      setError(result.error.message ?? 'Removing the passkey failed.')
    }

    setRemoving(undefined)
    await refresh()
  }

  return (
    <SettingsSection
      title="Passkeys"
      info={
        <InfoTip label="Passkeys">
          Sign in without a password, with Touch ID, your phone or a security
          key.
        </InfoTip>
      }
      action={
        <Button size="sm" pending={adding} onClick={() => void add()}>
          Add passkey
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
      {passkeys.data && passkeys.data.length > 0 && (
        <List>
          {passkeys.data.map((passkey) => (
            <ListItem key={passkey.id} title={passkey.name || 'Passkey'}>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setRemoving({ id: passkey.id })}
              >
                Remove
              </Button>
            </ListItem>
          ))}
        </List>
      )}
      <AlertDialog
        open={Boolean(removing)}
        onOpenChange={(next) => {
          if (!next && !removingPending) {
            setRemoving(undefined)
          }
        }}
        dismissible={!removingPending}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove passkey?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={removingPending}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="danger"
              pending={removingPending}
              onClick={() => void remove()}
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SettingsSection>
  )
}
