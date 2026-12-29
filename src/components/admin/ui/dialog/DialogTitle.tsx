import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<DialogPrimitive.Title.Props, 'className'> {
  children?: ReactNode
  className?: string
}

export default function DialogTitle({ className, ...props }: Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn('text-lg font-medium tracking-tight', className)}
      {...props}
    />
  )
}
