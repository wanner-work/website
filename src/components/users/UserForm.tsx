import { useMutation, useQueryClient } from '@tanstack/react-query'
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
  // The account to edit; without it the form creates a new one.
  user?: UserItem
  onDone: () => void
}

// Creates an account (with its first password) or changes name, username and
// e-mail of one.
export default function UserForm({ user, onDone }: Props) {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const [error, setError] = useState<string>()

  const finish = async (title: string) => {
    notify({ tone: 'success', title })
    await queryClient.invalidateQueries({ queryKey: orpc.users.key() })
    onDone()
  }

  const create = useMutation(
    orpc.users.create.mutationOptions({
      onSuccess: (created) => finish(`${created.name} can sign in now`),
      onError: (failure) => setError(failure.message)
    })
  )
  const update = useMutation(
    orpc.users.update.mutationOptions({
      onSuccess: (updated) => finish(`${updated.name} saved`),
      onError: (failure) => setError(failure.message)
    })
  )
  const pending = create.isPending || update.isPending

  return (
    <form
      className="grid gap-4 border-b border-line py-6 first:pt-0 sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault()

        const form = new FormData(event.currentTarget)
        const values = {
          name: readText(form, 'name').trim(),
          username: readText(form, 'username').trim(),
          email: readText(form, 'email').trim()
        }

        setError(undefined)

        if (user) {
          update.mutate({ id: user.id, ...values })
        } else {
          create.mutate({ ...values, password: readText(form, 'password') })
        }
      }}
    >
      <Field label="Name">
        <Input
          name="name"
          required
          autoComplete="off"
          defaultValue={user?.name}
        />
      </Field>
      <Field label="Username" hint="Letters, digits, _ and . (3 to 30).">
        <Input
          name="username"
          required
          minLength={3}
          maxLength={30}
          pattern="[a-zA-Z0-9_.]+"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          defaultValue={user?.username ?? ''}
        />
      </Field>
      <Field label="E-mail">
        <Input
          name="email"
          type="email"
          required
          autoComplete="off"
          defaultValue={user?.email}
        />
      </Field>
      {!user && (
        <Field label="Password" hint="At least 10 characters.">
          <Input
            name="password"
            type="password"
            required
            minLength={10}
            autoComplete="new-password"
          />
        </Field>
      )}
      {error && (
        <div className="sm:col-span-2">
          <AuthError>{error}</AuthError>
        </div>
      )}
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" variant="primary" disabled={pending}>
          {user ? 'Save' : 'Create user'}
        </Button>
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
