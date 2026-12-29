import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'

interface Props extends Omit<DialogPrimitive.Trigger.Props, 'children'> {
  children?: ReactNode
}

export default function DialogTrigger({ children, ...props }: Props) {
  return (
    <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props}>
      {children}
    </DialogPrimitive.Trigger>
  )
}
