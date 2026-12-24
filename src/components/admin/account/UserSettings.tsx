import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import authClient from '@/api/authClient'
import orpc from '@/api/orpc'
import AuthError from '@/components/admin/auth/AuthError'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import SettingsSection from '@/components/admin/settings/SettingsSection'
import Button from '@/components/worktime/ui/Button'
import Field from '@/components/worktime/ui/Field'
import Input from '@/components/worktime/ui/Input'
import formatAdminDate from '@/methods/admin/formatAdminDate'
import readText from '@/methods/forms/readText'

// The accounts of the admin. Every signed-in user can add others; there is
// no public sign-up. Time entries belong to the user who worked them.
export default function UserSettings() {
  const queryClient = useQueryClient()
  const session = authClient.useSession()
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState<string>()
  const users = useQuery(orpc.users.list.queryOptions())

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: orpc.users.key() })

  const create = useMutation(
    orpc.users.create.mutationOptions({
      onSuccess: async () => {
        setAdding(false)
        await refresh()
      },
      onError: (failure) => setError(failure.message)
    })
  )
  const remove = useMutation(
    orpc.users.remove.mutationOptions({
      onSuccess: refresh,
      onError: (failure) => setError(failure.message)
    })
  )

  return (
    <SettingsSection
      title="Users"
      description="Everyone here can see and edit all time entries. Timers and new entries belong to whoever is signed in."
      action={
        !adding && (
          <Button
            size="sm"
            onClick={() => {
              setError(undefined)
              setAdding(true)
            }}
          >
            <UserPlus /> Add user
          </Button>
        )
      }
    >
      {adding && (
        <form
          className="grid gap-4 border-b border-line py-6 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault()

            const form = new FormData(event.currentTarget)

            setError(undefined)
            create.mutate({
              name: readText(form, 'name').trim(),
              username: readText(form, 'username').trim(),
              email: readText(form, 'email').trim(),
              password: readText(form, 'password')
            })
          }}
        >
          <Field label="Name">
            <Input name="name" required autoComplete="off" />
          </Field>
          <Field label="Username">
            <Input
              name="username"
              required
              minLength={3}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
            />
          </Field>
          <Field label="E-mail">
            <Input name="email" type="email" required autoComplete="off" />
          </Field>
          <Field label="Password" hint="At least 10 characters.">
            <Input
              name="password"
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
            />
          </Field>
          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit" variant="primary" disabled={create.isPending}>
              Create user
            </Button>
            <Button variant="ghost" onClick={() => setAdding(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}
      {error && (
        <div className="py-5">
          <AuthError>{error}</AuthError>
        </div>
      )}
      {users.data?.map((user) => {
        const self = user.id === session.data?.user.id

        return (
          <SettingsRow
            key={user.id}
            label={self ? `${user.name} (you)` : user.name}
            description={[
              user.username,
              user.email,
              `since ${formatAdminDate(user.createdAt)}`
            ]
              .filter(Boolean)
              .join(' · ')}
          >
            {!self && (
              <Button
                size="sm"
                variant="ghost"
                disabled={remove.isPending}
                onClick={() => {
                  if (window.confirm(`Remove ${user.name}?`)) {
                    setError(undefined)
                    remove.mutate({ id: user.id })
                  }
                }}
              >
                Remove
              </Button>
            )}
          </SettingsRow>
        )
      })}
    </SettingsSection>
  )
}
