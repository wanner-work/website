import type { HTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends HTMLAttributes<HTMLElement> {
  padding?: 'sm' | 'md'
  muted?: boolean
}

export default function Card({
  className,
  padding = 'md',
  muted,
  ...props
}: Props) {
  return (
    <section
      className={cn(
        'animate-rise rounded-card border border-line bg-card',
        padding === 'sm' ? 'p-3' : 'p-5',
        muted && 'opacity-60',
        className
      )}
      {...props}
    />
  )
}
