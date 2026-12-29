import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'
import Button from '@/components/admin/ui/Button'

interface Props extends Omit<DialogPrimitive.Close.Props, 'children'> {
  children?: ReactNode
}

// A button that closes the dialog. Without a custom `render` it is a
// secondary Button, like a footer cancel action.
export default function DialogClose({ children, ...props }: Props) {
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      {...props}
      render={props.render ?? <Button variant="secondary" />}
    >
      {children}
    </DialogPrimitive.Close>
  )
}
