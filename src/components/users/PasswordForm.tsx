import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import orpc from '@/api/orpc'
import AuthError from '@/components/admin/auth/AuthError'
import Button from '@/components/admin/ui/Button'
import DialogBody from '@/components/admin/ui/dialog/DialogBody'
import DialogFooter from '@/components/admin/ui/dialog/DialogFooter'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import useToast from '@/hooks/admin/useToast'
import readText from '@/methods/forms/readText'
import type UserItem from '@/types/users/UserItem'

interface Props {
  user: UserItem
  onDone: () => void
  onBack: () => void
  onSavingChange?: (saving: boolean) => void
}

// Sets a new password for another account; it is signed out everywhere.
export default function PasswordForm({
  user,
  onDone,
  onBack,
  onSavingChange
}: Props) {
  const { notify } = useToast()
  const [error, setError] = useState<string>()
  const save = useMutation(
    orpc.users.password.mutationOptions({
      onSuccess: () => {
        notify({
          tone: 'success',
          title: `New password for ${user.name}`,
          description: 'Signed out on every device.'
        })
        onDone()
      },
      onError: (failure) => setError(failure.message)
    })
  )
  const pending = save.isPending

  useEffect(() => {
    onSavingChange?.(pending)
  }, [pending, onSavingChange])

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(event) => {
        event.preventDefault()
        setError(undefined)
        save.mutate({
          id: user.id,
          password: readText(new FormData(event.currentTarget), 'password')
        })
      }}
    >
      <DialogBody>
        <div className="flex flex-col gap-4">
          <Field
            label={`New password for ${user.name}`}
            htmlFor="user-password"
            info={
              <InfoTip label="New password">
                At least 10 characters. Signs them out on every device.
              </InfoTip>
            }
          >
            <Input
              id="user-password"
              name="password"
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              data-autofocus
            />
          </Field>
          {error && <AuthError>{error}</AuthError>}
        </div>
      </DialogBody>
      <DialogFooter>
        <Button disabled={pending} onClick={onBack}>
          Back
        </Button>
        <Button type="submit" variant="primary" sound="" pending={pending}>
          Save password
        </Button>
      </DialogFooter>
    </form>
  )
}
