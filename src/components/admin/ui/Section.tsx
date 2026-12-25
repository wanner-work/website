import type { HTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends HTMLAttributes<HTMLElement> {
  muted?: boolean
}

// A block of a page without a frame: a hairline on top separates it from
// what comes before, like the sections of the website.
export default function Section({ className, muted, ...props }: Props) {
  return (
    <section
      className={cn(
        'animate-enter border-t border-line pt-5',
        muted && 'opacity-60',
        className
      )}
      {...props}
    />
  )
}
