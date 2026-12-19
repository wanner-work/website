import type { InputHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md'
}

export default function Input({ className, size = 'md', ...props }: Props) {
  return (
    <input
      data-ruido="type"
      className={cn(
        'w-full min-w-0 border border-line bg-surface text-foreground transition outline-none placeholder:text-faint focus:border-foreground/60 focus:ring-2 focus:ring-foreground/20',
        size === 'sm' ? 'h-8 px-3 text-xs' : 'h-10 px-3.5 text-sm',
        className
      )}
      {...props}
    />
  )
}
