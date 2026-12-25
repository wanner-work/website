import cn from '@/methods/ui/cn'

interface Props<T extends string | number> {
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  label?: string
  // As joined cells of a FilterBar instead of plain words.
  bare?: boolean
  className?: string
}

// Options as plain words; the chosen one is underlined like the active tab.
export default function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
  bare,
  className
}: Props<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        bare ? 'flex gap-px' : 'inline-flex items-center gap-4',
        className
      )}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          data-ruido="select"
          onClick={() => onChange(option.value)}
          className={cn(
            'cursor-pointer border-b transition duration-200 ease-glide',
            bare ? 'h-11 bg-background px-4 text-sm' : 'h-8 text-xs',
            option.value === value
              ? cn('border-foreground text-foreground', bare && 'bg-surface')
              : cn(
                  'border-transparent text-muted hover:text-foreground',
                  bare && 'hover:bg-surface'
                )
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
