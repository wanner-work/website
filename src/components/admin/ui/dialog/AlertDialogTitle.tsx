import type { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'
import DialogTitle from './DialogTitle'

interface Props extends Omit<DialogPrimitive.Title.Props, 'className'> {
  children?: ReactNode
  className?: string
}

export default function AlertDialogTitle(props: Props) {
  return <DialogTitle {...props} />
}
