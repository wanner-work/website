import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<DialogPrimitive.Description.Props, 'className'> {
  children?: ReactNode
  className?: string
}

export default function DialogDescription({ className, ...props }: Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn('text-sm leading-6 text-muted', className)}
      {...props}
    />
  )
}
