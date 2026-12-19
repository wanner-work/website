import cn from '@/methods/ui/cn'

interface Props<T extends string | number> {
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  label?: string
  className?: string
}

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
      className={cn('inline-flex items-center gap-1', className)}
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
            'h-8 cursor-pointer rounded-full px-3 text-xs transition duration-200 ease-glide',
            option.value === value
              ? 'bg-raised text-foreground ring-1 ring-line'
              : 'text-muted hover:text-foreground'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
