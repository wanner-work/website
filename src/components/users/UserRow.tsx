import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import orpc from '@/api/orpc'
import AuthError from '@/components/admin/auth/AuthError'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import Button from '@/components/admin/ui/Button'
import useToast from '@/hooks/admin/useToast'
import formatAdminDate from '@/methods/admin/formatAdminDate'
import type UserItem from '@/types/users/UserItem'
import PasswordForm from './PasswordForm'
import UserForm from './UserForm'

interface Props {
  user: UserItem
  self: boolean
}

// One account: its details and what can be done with it. Your own password
// and your own removal are not here: the password is changed under Account.
export default function UserRow({ user, self }: Props) {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const [mode, setMode] = useState<'view' | 'edit' | 'password'>('view')
  const [error, setError] = useState<string>()
  const remove = useMutation(
    orpc.users.remove.mutationOptions({
      onSuccess: async () => {
        notify({ tone: 'success', title: `${user.name} removed` })
        await queryClient.invalidateQueries({ queryKey: orpc.users.key() })
      },
      onError: (failure) => setError(failure.message)
    })
  )

  const close = () => setMode('view')

  if (mode === 'edit') {
    return <UserForm user={user} onDone={close} />
  }

  if (mode === 'password') {
    return <PasswordForm user={user} onDone={close} />
  }

  return (
    <SettingsRow
      label={self ? `${user.name} (you)` : user.name}
      description={
        <>
          {[
            user.username,
            user.email,
            `since ${formatAdminDate(user.createdAt)}`
          ]
            .filter(Boolean)
            .join(' · ')}
          {error && (
            <span className="mt-3 block">
              <AuthError>{error}</AuthError>
            </span>
          )}
        </>
      }
    >
      <div className="flex gap-1">
        <Button size="sm" variant="ghost" onClick={() => setMode('edit')}>
          Edit
        </Button>
        {!self && (
          <>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setMode('password')}
            >
              Password
            </Button>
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
          </>
        )}
      </div>
    </SettingsRow>
  )
}
