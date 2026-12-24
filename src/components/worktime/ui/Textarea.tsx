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
        'min-h-24 w-full border border-line bg-transparent px-3.5 py-2.5 text-sm text-foreground transition outline-none placeholder:text-faint hover:border-faint focus:border-foreground',
        className
      )}
      {...props}
    />
  )
}
