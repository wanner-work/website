import cn from '@/methods/ui/cn'

interface Props<T extends string | number> {
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  label?: string
  className?: string
}

// Options as plain words; the chosen one is underlined like the active tab.
export default function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
  className
}: Props<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('inline-flex items-center gap-4', className)}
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
            'h-8 cursor-pointer border-b text-xs transition duration-200 ease-glide',
            option.value === value
              ? 'border-foreground text-foreground'
              : 'border-transparent text-muted hover:text-foreground'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
