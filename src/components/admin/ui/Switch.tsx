import cn from '@/methods/ui/cn'

interface Props {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  ariaLabel?: string
  disabled?: boolean
  className?: string
}

// A labelled switch: the label and the switch share one centre line, square
// corners like the rest of the admin. The thumb is centred in the track and
// keeps the same inset on both sides in either state.
export default function Switch({
  checked,
  onChange,
  label,
  ariaLabel,
  disabled,
  className
}: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      data-ruido="select"
      onClick={() => onChange(!checked)}
      className={cn(
        'inline-flex h-11 cursor-pointer items-center gap-2.5 text-sm text-muted transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-default disabled:hover:text-muted md:h-10',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center border transition-colors duration-200',
          checked
            ? 'border-foreground bg-foreground'
            : 'border-line bg-transparent hover:border-faint'
        )}
      >
        <span
          className={cn(
            'ml-0.75 block size-4 transition-transform duration-200 ease-glide motion-reduce:transition-none',
            checked ? 'translate-x-5 bg-background' : 'bg-muted'
          )}
        />
      </span>
      <span className="leading-none">{label}</span>
    </button>
  )
}
