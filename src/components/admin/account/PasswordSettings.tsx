import { useState } from 'react'
import authClient from '@/api/authClient'
import AuthError from '@/components/admin/auth/AuthError'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/admin/ui/Button'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import useToast from '@/hooks/admin/useToast'
import readText from '@/methods/forms/readText'

// Your own password, changed with the current one. Other devices are signed
// out; this one stays signed in.
export default function PasswordSettings() {
  const { notify } = useToast()
  const [error, setError] = useState<string>()
  const [pending, setPending] = useState(false)

  const submit = async (form: HTMLFormElement) => {
    const data = new FormData(form)

    setError(undefined)
    setPending(true)

    const result = await authClient.changePassword({
      currentPassword: readText(data, 'current'),
      newPassword: readText(data, 'password'),
      revokeOtherSessions: true
    })

    setPending(false)

    if (result.error) {
      setError(result.error.message ?? 'Changing the password failed.')
    } else {
      form.reset()
      notify({ tone: 'success', title: 'Password changed' })
    }
  }

  return (
    <SettingsSection
      title="Password"
      info={
        <InfoTip label="Password">
          Change the password of your account. Your other devices are signed
          out.
        </InfoTip>
      }
    >
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault()
          void submit(event.currentTarget)
        }}
      >
        <Field label="Current password">
          <Input
            name="current"
            type="password"
            required
            autoComplete="current-password"
          />
        </Field>
        <Field
          label="New password"
          htmlFor="account-new-password"
          info={<InfoTip label="New password">At least 10 characters.</InfoTip>}
        >
          <Input
            id="account-new-password"
            name="password"
            type="password"
            required
            minLength={10}
            autoComplete="new-password"
          />
        </Field>
        {error && (
          <div className="sm:col-span-2">
            <AuthError>{error}</AuthError>
          </div>
        )}
        <div className="sm:col-span-2">
          <Button type="submit" variant="primary" pending={pending}>
            Change password
          </Button>
        </div>
      </form>
    </SettingsSection>
  )
}
