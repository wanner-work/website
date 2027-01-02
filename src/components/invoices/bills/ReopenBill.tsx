import { useState } from 'react'
import Button from '@/components/admin/ui/Button'
import AlertDialog from '@/components/admin/ui/dialog/AlertDialog'
import AlertDialogAction from '@/components/admin/ui/dialog/AlertDialogAction'
import AlertDialogCancel from '@/components/admin/ui/dialog/AlertDialogCancel'
import AlertDialogContent from '@/components/admin/ui/dialog/AlertDialogContent'
import AlertDialogDescription from '@/components/admin/ui/dialog/AlertDialogDescription'
import AlertDialogFooter from '@/components/admin/ui/dialog/AlertDialogFooter'
import AlertDialogHeader from '@/components/admin/ui/dialog/AlertDialogHeader'
import AlertDialogTitle from '@/components/admin/ui/dialog/AlertDialogTitle'
import useBillMutations from '@/hooks/invoices/useBillMutations'
import type Bill from '@/types/invoices/Bill'

interface Props {
  bill: Bill
}

// Turns an issued invoice back into a draft, so it can be corrected.
export default function ReopenBill({ bill }: Props) {
  const { status } = useBillMutations()
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Bearbeiten</Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        dismissible={!status.isPending}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Rechnung wieder bearbeiten?</AlertDialogTitle>
            <AlertDialogDescription>
              Sie wird wieder zum Entwurf und behält ihre Nummer. Ein bereits
              verschicktes PDF ändert sich nicht.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={status.isPending}>
              Abbrechen
            </AlertDialogCancel>
            <AlertDialogAction
              pending={status.isPending}
              onClick={() => status.mutate({ id: bill.id, status: 'draft' })}
            >
              Bearbeiten
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
