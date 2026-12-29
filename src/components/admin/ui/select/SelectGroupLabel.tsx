import { Select as SelectPrimitive } from '@base-ui/react/select'
import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<SelectPrimitive.GroupLabel.Props, 'className'> {
  children?: ReactNode
  className?: string
}

export default function SelectGroupLabel({ className, ...props }: Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-group-label"
      className={cn('px-3 py-1.5 text-meta text-muted', className)}
      {...props}
    />
  )
}
