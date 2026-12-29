import { Search } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'className'
> {
  label: string
  className?: string
}

// A search field with a magnifier icon, a cell of the FilterRow frame: 44px
// high like the quiet selects beside it. Size it through className (e.g.
// w-full sm:w-64).
export default function FilterSearch({ label, className, ...props }: Props) {
  return (
    <label
      className={cn(
        'flex h-11 min-w-0 cursor-text items-center gap-2.5 bg-background px-3.5 text-sm transition focus-within:bg-surface hover:bg-surface',
        className
      )}
    >
      <Search aria-hidden="true" className="size-4 shrink-0 text-muted" />
      <input
        type="search"
        aria-label={label}
        className="h-full w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-faint"
        {...props}
      />
    </label>
  )
}
