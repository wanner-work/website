import type { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import DialogContent from './DialogContent'

interface Props extends Omit<DialogPrimitive.Popup.Props, 'ref' | 'className'> {
  size?: 'sm' | 'default' | 'lg'
  className?: string
}

export default function AlertDialogContent(props: Props) {
  return <DialogContent {...props} />
}
