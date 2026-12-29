import { useMutation, useQueryClient } from '@tanstack/react-query'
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
  // The account to edit; without it the form creates a new one.
  user?: UserItem
  onDone: () => void
  onPassword?: () => void
  onRemove?: () => void
  onSavingChange?: (saving: boolean) => void
}

// Creates an account (with its first password) or changes name, username and
// e-mail of one. Editing another person also offers password and removal.
export default function UserForm({
  user,
  onDone,
  onPassword,
  onRemove,
  onSavingChange
}: Props) {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const [error, setError] = useState<string>()
  const [finishing, setFinishing] = useState(false)

  const finish = async (title: string) => {
    setFinishing(true)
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
  const pending = create.isPending || update.isPending || finishing

  useEffect(() => {
    onSavingChange?.(pending)
  }, [pending, onSavingChange])

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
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
      <DialogBody>
        <div className="flex flex-col gap-4">
          <Field label="Name">
            <Input
              name="name"
              required
              autoComplete="off"
              defaultValue={user?.name}
              data-autofocus
            />
          </Field>
          <Field
            label="Username"
            htmlFor="user-username"
            info={
              <InfoTip label="Username">
                Letters, digits, _ and . (3 to 30 characters).
              </InfoTip>
            }
          >
            <Input
              id="user-username"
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
            <Field
              label="Password"
              htmlFor="user-new-password"
              info={<InfoTip label="Password">At least 10 characters.</InfoTip>}
            >
              <Input
                id="user-new-password"
                name="password"
                type="password"
                required
                minLength={10}
                autoComplete="new-password"
              />
            </Field>
          )}
          {error && <AuthError>{error}</AuthError>}
        </div>
      </DialogBody>
      <DialogFooter>
        {user && (onPassword || onRemove) && (
          <div className="flex flex-col gap-2 sm:mr-auto sm:flex-row sm:items-center">
            {onPassword && (
              <Button
                variant="ghost"
                disabled={pending}
                className="max-sm:w-full"
                onClick={onPassword}
              >
                Set password
              </Button>
            )}
            {onRemove && (
              <Button
                variant="danger-ghost"
                disabled={pending}
                className="max-sm:w-full"
                onClick={onRemove}
              >
                Remove
              </Button>
            )}
          </div>
        )}
        <Button disabled={pending} onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" sound="" pending={pending}>
          {user ? 'Save' : 'Create user'}
        </Button>
      </DialogFooter>
    </form>
  )
}
