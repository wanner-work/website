import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import orpc from '@/api/orpc'
import AuthError from '@/components/admin/auth/AuthError'
import Button from '@/components/admin/ui/Button'
import Dialog from '@/components/admin/ui/dialog/Dialog'
import DialogBody from '@/components/admin/ui/dialog/DialogBody'
import DialogContent from '@/components/admin/ui/dialog/DialogContent'
import DialogFooter from '@/components/admin/ui/dialog/DialogFooter'
import DialogHeader from '@/components/admin/ui/dialog/DialogHeader'
import DialogTitle from '@/components/admin/ui/dialog/DialogTitle'
import useToast from '@/hooks/admin/useToast'
import type UserItem from '@/types/users/UserItem'
import PasswordForm from './PasswordForm'
import UserForm from './UserForm'

interface Props {
  open: boolean
  // The account being edited; without it the dialog adds a new one.
  user?: UserItem
  self: boolean
  onClose: () => void
}

type Step = 'details' | 'password' | 'remove'

// The one dialog of the Users app: create or edit a user, switch to a new
// password or to the in-dialog removal confirmation. Keeps the last user
// while closing, so the exit animation still has its content.
export default function UserDialog({ open, user, self, onClose }: Props) {
  const queryClient = useQueryClient()
  const { notify } = useToast()
  const [shown, setShown] = useState(user)
  const [wasOpen, setWasOpen] = useState(open)
  const [step, setStep] = useState<Step>('details')
  const [formSaving, setFormSaving] = useState(false)
  const [error, setError] = useState<string>()

  if (open && shown !== user) {
    setShown(user)
  }

  if (open !== wasOpen) {
    setWasOpen(open)

    if (open) {
      setStep('details')
      setFormSaving(false)
      setError(undefined)
    }
  }

  const remove = useMutation(orpc.users.remove.mutationOptions())
  const saving = formSaving || remove.isPending
  const current = open ? user : shown
  const canManage = Boolean(current) && !self
  const title =
    step === 'password'
      ? 'Set password'
      : step === 'remove'
        ? 'Remove user'
        : current
          ? 'Edit user'
          : 'Add user'

  const submitRemove = () => {
    if (!current) {
      return
    }

    setError(undefined)

    void remove.mutateAsync({ id: current.id }).then(
      async () => {
        notify({ tone: 'success', title: `${current.name} removed` })
        await queryClient.invalidateQueries({ queryKey: orpc.users.key() })
        onClose()
      },
      (failure: Error) => setError(failure.message)
    )
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          onClose()
        }
      }}
      dismissible={!saving}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {step === 'details' && (
          <UserForm
            key={current?.id ?? 'new'}
            user={current}
            self={self}
            onDone={onClose}
            onPassword={canManage ? () => setStep('password') : undefined}
            onRemove={canManage ? () => setStep('remove') : undefined}
            onSavingChange={setFormSaving}
          />
        )}
        {step === 'password' && current && (
          <PasswordForm
            user={current}
            onDone={onClose}
            onBack={() => setStep('details')}
            onSavingChange={setFormSaving}
          />
        )}
        {step === 'remove' && current && (
          <form
            className="flex min-h-0 flex-1 flex-col"
            onSubmit={(event) => {
              event.preventDefault()
              submitRemove()
            }}
          >
            <DialogBody>
              <p className="text-sm">
                Remove {current.name}? This cannot be undone.
              </p>
              {error && (
                <div className="mt-3">
                  <AuthError>{error}</AuthError>
                </div>
              )}
            </DialogBody>
            <DialogFooter>
              <Button
                disabled={remove.isPending}
                onClick={() => setStep('details')}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="danger"
                sound=""
                pending={remove.isPending}
              >
                Remove
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
