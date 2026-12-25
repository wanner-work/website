import { Search } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'

interface Props extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size'
> {
  label: string
}

// A search field as a bare cell of a FilterBar.
export default function FilterSearch({ label, ...props }: Props) {
  return (
    <label className="flex h-11 min-w-0 cursor-text items-center gap-2.5 bg-background px-4 transition focus-within:bg-surface hover:bg-surface">
      <Search className="size-3.5 shrink-0 text-muted" />
      <input
        type="search"
        aria-label={label}
        data-ruido="type"
        className="h-full w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-faint"
        {...props}
      />
    </label>
  )
}
