import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'ghost'
    | 'accent'
    | 'danger'
    | 'danger-ghost'
  size?: 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'
  // Shows a spinner in place of the label (the label keeps its width) and
  // disables the button with aria-busy until the action settles.
  pending?: boolean
  sound?: string
}

const variants = {
  primary: 'bg-foreground text-background hover:opacity-90',
  accent: 'bg-foreground text-background hover:opacity-90',
  secondary:
    'border border-line text-foreground hover:border-faint hover:bg-surface',
  ghost: 'text-muted hover:bg-surface hover:text-foreground',
  danger: 'bg-danger text-background hover:opacity-90',
  'danger-ghost': 'text-danger hover:bg-danger/10'
}

// Heights are 44px on touch screens (below md) and the listed desktop size
// from md up: sm 32, md 40, lg 44.
const sizes = {
  sm: 'h-11 px-3 text-xs md:h-8 [&_svg]:size-3.5',
  md: 'h-11 px-4 text-sm md:h-10 [&_svg]:size-4',
  lg: 'h-11 px-5 text-sm [&_svg]:size-4',
  icon: 'size-11 justify-center md:size-10 [&_svg]:size-4',
  'icon-sm': 'size-11 justify-center md:size-8 [&_svg]:size-3.5'
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  sound,
  pending,
  disabled,
  className,
  type = 'button',
  children,
  ...props
}: Props) {
  const compact = size === 'sm' || size === 'icon-sm'

  return (
    <button
      type={type}
      data-ruido={sound ?? ''}
      {...props}
      aria-busy={pending || undefined}
      disabled={pending || disabled}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center whitespace-nowrap transition duration-200 ease-glide select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:pointer-events-none [&_svg]:shrink-0',
        !pending && 'disabled:opacity-40',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {pending && (
        <LoaderCircle
          aria-hidden="true"
          className="absolute size-4 animate-spin motion-reduce:animate-none"
        />
      )}
      <span
        className={cn(
          'inline-flex items-center',
          compact ? 'gap-1.5' : 'gap-2',
          pending && 'opacity-0'
        )}
      >
        {children}
      </span>
    </button>
  )
}
