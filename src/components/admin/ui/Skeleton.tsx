import cn from '@/methods/ui/cn'

interface Props {
  className?: string
}

// A calm placeholder block: a surface fill that breathes slowly in opacity.
// Static with reduced motion. Match the size of the content it stands in
// for; use one skeleton per loading view, never chained ones.
export default function Skeleton({ className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block animate-breathe bg-surface motion-reduce:animate-none',
        className
      )}
    />
  )
}
