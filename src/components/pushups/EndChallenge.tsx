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
import usePushupMutations from '@/hooks/pushups/usePushupMutations'

// Ends the running challenge after a confirmation.
export default function EndChallenge() {
  const { end } = usePushupMutations()
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="ghost" onClick={() => setOpen(true)}>
        Challenge beenden
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        dismissible={!end.isPending}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Challenge beenden?</AlertDialogTitle>
            <AlertDialogDescription>
              Sie lässt sich danach nicht fortsetzen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={end.isPending}>
              Abbrechen
            </AlertDialogCancel>
            <AlertDialogAction
              variant="danger"
              pending={end.isPending}
              onClick={() => {
                void end.mutateAsync(undefined).then(
                  () => setOpen(false),
                  () => undefined
                )
              }}
            >
              Beenden
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
