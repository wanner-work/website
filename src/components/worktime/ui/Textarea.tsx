import type { TextareaHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

export default function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      data-ruido="type"
      className={cn(
        'min-h-24 w-full border border-line bg-surface px-3.5 py-2.5 text-sm text-foreground transition outline-none placeholder:text-faint focus:border-foreground/60 focus:ring-2 focus:ring-foreground/20',
        className
      )}
      {...props}
    />
  )
}
