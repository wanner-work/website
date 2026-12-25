import { ChevronDown } from 'lucide-react'
import type { SelectHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg'
  // Without its own border, for a cell of a joined bar.
  bare?: boolean
}

export default function Select({
  className,
  size = 'md',
  bare,
  children,
  ...props
}: Props) {
  return (
    <div className={cn('relative min-w-0', className)}>
      <select
        data-ruido="select"
        className={cn(
          'w-full min-w-0 cursor-pointer appearance-none pr-9 text-foreground transition outline-none',
          bare
            ? 'bg-background hover:bg-surface focus:bg-surface'
            : 'border border-line bg-transparent hover:border-faint focus:border-foreground',
          {
            sm: 'h-8 pl-3 text-xs',
            md: 'h-10 pl-3.5 text-sm',
            lg: 'h-11 pl-4 text-sm'
          }[size]
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-muted" />
    </div>
  )
}
