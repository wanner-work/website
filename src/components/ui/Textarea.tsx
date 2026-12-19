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
        'min-h-24 w-full rounded-xl border border-line bg-raised px-3.5 py-2.5 text-sm text-foreground transition outline-none placeholder:text-faint focus:border-accent/60 focus:ring-2 focus:ring-accent/20',
        className
      )}
      {...props}
    />
  )
}
