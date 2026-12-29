import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type DialogChangeEventDetails from '@/types/admin/DialogChangeEventDetails'
import Dialog from './Dialog'

interface Props extends Omit<DialogPrimitive.Root.Props, 'onOpenChange'> {
  onOpenChange?: (open: boolean, details: DialogChangeEventDetails) => void
  dismissible?: boolean
}

// Confirmations and errors. Same shell as Dialog (modal on wide screens,
// bottom sheet on phones) but compact, role="alertdialog", no close button
// and no dismissal by an outside press. The safe choice
// (AlertDialogCancel) gets focus. Use it for a standalone confirmation;
// inside a dialog, switch to a confirm step in the dialog's own content.
export default function AlertDialog(props: Props) {
  return <Dialog {...props} alert />
}
