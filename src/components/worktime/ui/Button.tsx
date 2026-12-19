import type { ButtonHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent' | 'danger'
  size?: 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'
  sound?: string
}

const variants = {
  primary: 'bg-foreground text-background hover:opacity-90',
  secondary:
    'bg-surface text-foreground border border-line hover:border-faint/60',
  ghost: 'text-muted hover:text-foreground hover:bg-surface',
  accent: 'bg-foreground text-background hover:brightness-105',
  danger: 'bg-danger text-white hover:opacity-90'
}

const sizes = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
  icon: 'size-10 justify-center',
  'icon-sm': 'size-8 justify-center'
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  sound,
  className,
  type = 'button',
  ...props
}: Props) {
  return (
    <button
      type={type}
      data-ruido={sound ?? ''}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center font-medium whitespace-nowrap transition duration-200 ease-glide select-none active:scale-97 disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
}
