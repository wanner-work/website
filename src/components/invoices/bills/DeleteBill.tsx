import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import Button from '@/components/admin/ui/Button'
import AlertDialog from '@/components/admin/ui/dialog/AlertDialog'
import AlertDialogAction from '@/components/admin/ui/dialog/AlertDialogAction'
import AlertDialogCancel from '@/components/admin/ui/dialog/AlertDialogCancel'
import AlertDialogContent from '@/components/admin/ui/dialog/AlertDialogContent'
import AlertDialogFooter from '@/components/admin/ui/dialog/AlertDialogFooter'
import AlertDialogHeader from '@/components/admin/ui/dialog/AlertDialogHeader'
import AlertDialogTitle from '@/components/admin/ui/dialog/AlertDialogTitle'
import useBillMutations from '@/hooks/invoices/useBillMutations'
import type Bill from '@/types/invoices/Bill'

interface Props {
  bill: Bill
  disabled?: boolean
}

// Deletes a draft after a confirmation and returns to the list.
export default function DeleteBill({ bill, disabled }: Props) {
  const navigate = useNavigate()
  const { remove } = useBillMutations()
  const [open, setOpen] = useState(false)

  const confirm = async () => {
    await remove.mutateAsync({ id: bill.id })
    setOpen(false)
    await navigate({ to: '/admin/invoices' })
  }

  return (
    <>
      <Button
        variant="danger-ghost"
        className="max-sm:w-full sm:mr-auto"
        disabled={disabled}
        onClick={() => setOpen(true)}
      >
        Löschen
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        dismissible={!remove.isPending}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              «{bill.title}» endgültig löschen?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={remove.isPending}>
              Abbrechen
            </AlertDialogCancel>
            <AlertDialogAction
              variant="danger"
              pending={remove.isPending}
              onClick={() => void confirm().catch(() => undefined)}
            >
              Löschen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
