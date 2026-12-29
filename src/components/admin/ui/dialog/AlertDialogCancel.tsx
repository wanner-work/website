import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'
import Button from '@/components/admin/ui/Button'

interface Props extends Omit<DialogPrimitive.Close.Props, 'children'> {
  children?: ReactNode
  variant?:
    | 'primary'
    | 'secondary'
    | 'ghost'
    | 'accent'
    | 'danger'
    | 'danger-ghost'
  size?: 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'
  sound?: string
}

// The safe choice: closes the alert dialog and gets initial focus.
export default function AlertDialogCancel({
  children,
  variant = 'secondary',
  size = 'md',
  sound,
  ...props
}: Props) {
  return (
    <DialogPrimitive.Close
      data-autofocus
      data-slot="alert-dialog-cancel"
      {...props}
      render={<Button variant={variant} size={size} sound={sound} />}
    >
      {children}
    </DialogPrimitive.Close>
  )
}
