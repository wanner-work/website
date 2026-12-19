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
        'w-full min-w-0 border border-line bg-raised text-foreground transition outline-none placeholder:text-faint focus:border-accent/60 focus:ring-2 focus:ring-accent/20',
        size === 'sm'
          ? 'h-8 rounded-full px-3 text-xs'
          : 'h-10 rounded-xl px-3.5 text-sm',
        className
      )}
      {...props}
    />
  )
}
