import { Select as SelectPrimitive } from '@base-ui/react/select'
import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<
  SelectPrimitive.Item.Props,
  'children' | 'className'
> {
  children?: ReactNode
  className?: string
}

// An option in the select popup. The check mark sits in a fixed slot on the
// right, so choosing never shifts the label.
export default function SelectItem({ className, children, ...props }: Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        'flex min-h-9 cursor-pointer items-center gap-2 px-3 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-surface hover:bg-surface pointer-coarse:min-h-11 pointer-coarse:text-base',
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="min-w-0 flex-1 truncate">
        {children}
      </SelectPrimitive.ItemText>
      <span className="flex size-3.5 shrink-0 items-center justify-center text-muted">
        <SelectPrimitive.ItemIndicator>
          <Check className="size-3.5" aria-hidden="true" />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  )
}
