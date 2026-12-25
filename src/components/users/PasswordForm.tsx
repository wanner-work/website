import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import orpc from '@/api/orpc'
import AuthError from '@/components/admin/auth/AuthError'
import Button from '@/components/admin/ui/Button'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import useToast from '@/hooks/admin/useToast'
import readText from '@/methods/forms/readText'
import type UserItem from '@/types/users/UserItem'

interface Props {
  user: UserItem
  onDone: () => void
}

// Sets a new password for another account; it is signed out everywhere.
export default function PasswordForm({ user, onDone }: Props) {
  const { notify } = useToast()
  const [error, setError] = useState<string>()
  const save = useMutation(
    orpc.users.password.mutationOptions({
      onSuccess: () => {
        notify({
          tone: 'success',
          title: `New password for ${user.name}`,
          description: 'Their sessions have ended.'
        })
        onDone()
      },
      onError: (failure) => setError(failure.message)
    })
  )

  return (
    <form
      className="grid gap-4 border-b border-line py-6 first:pt-0 sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault()
        setError(undefined)
        save.mutate({
          id: user.id,
          password: readText(new FormData(event.currentTarget), 'password')
        })
      }}
    >
      <Field
        label={`New password for ${user.name}`}
        hint="At least 10 characters. Signs them out on every device."
      >
        <Input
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
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" variant="primary" disabled={save.isPending}>
          Set password
        </Button>
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
