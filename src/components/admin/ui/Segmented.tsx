import cn from '@/methods/ui/cn'

interface Props<T extends string | number> {
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  label?: string
  className?: string
}

// A segmented control of joined cells in one hairline frame: the chosen
// option sits on a surface fill with foreground text, the others are muted;
// equal height (36px from md, 44px on touch screens), same font weight for
// all options. Pass
// `className="max-md:flex max-md:w-full"` to let the options fill a phone row
// equally.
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
      className={cn(
        'inline-flex items-stretch divide-x divide-line border border-line',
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
            'inline-flex grow shrink-0 cursor-pointer touch-manipulation items-center justify-center text-sm whitespace-nowrap transition-colors duration-200 ease-glide focus-visible:-outline-offset-2',
            'h-11 px-4 md:h-9',
            option.value === value
              ? 'bg-surface text-foreground'
              : 'text-muted hover:text-foreground'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
