import type { ButtonHTMLAttributes } from 'react'
import Button from '@/components/admin/ui/Button'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'ghost'
    | 'accent'
    | 'danger'
    | 'danger-ghost'
  size?: 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'
  pending?: boolean
  sound?: string
}

// The confirming action. Pass variant="danger" for destructive actions.
export default function AlertDialogAction({
  variant = 'primary',
  size = 'md',
  pending,
  sound,
  ...props
}: Props) {
  return (
    <Button
      data-slot="alert-dialog-action"
      variant={variant}
      size={size}
      pending={pending}
      sound={sound}
      {...props}
    />
  )
}
