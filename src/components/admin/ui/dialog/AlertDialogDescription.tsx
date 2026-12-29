import type { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'
import DialogDescription from './DialogDescription'

interface Props extends Omit<DialogPrimitive.Description.Props, 'className'> {
  children?: ReactNode
  className?: string
}

export default function AlertDialogDescription(props: Props) {
  return <DialogDescription {...props} />
}
