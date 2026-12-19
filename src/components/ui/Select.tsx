import { ChevronDown } from 'lucide-react'
import type { SelectHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: 'sm' | 'md'
}

export default function Select({
  className,
  size = 'md',
  children,
  ...props
}: Props) {
  return (
    <div className={cn('relative min-w-0', className)}>
      <select
        data-ruido="select"
        className={cn(
          'w-full min-w-0 cursor-pointer appearance-none border border-line bg-raised pr-9 text-foreground transition outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20',
          size === 'sm'
            ? 'h-8 rounded-full pl-3 text-xs'
            : 'h-10 rounded-xl pl-3.5 text-sm'
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-muted" />
    </div>
  )
}
