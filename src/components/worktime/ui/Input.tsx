import type { InputHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg'
}

export default function Input({ className, size = 'md', ...props }: Props) {
  return (
    <input
      data-ruido="type"
      className={cn(
        'w-full min-w-0 border border-line bg-transparent text-foreground transition outline-none placeholder:text-faint hover:border-faint focus:border-foreground',
        {
          sm: 'h-8 px-3 text-xs',
          md: 'h-10 px-3.5 text-sm',
          lg: 'h-11 px-4 text-sm'
        }[size],
        className
      )}
      {...props}
    />
  )
}
