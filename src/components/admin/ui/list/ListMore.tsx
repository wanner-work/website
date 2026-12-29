import cn from '@/methods/ui/cn'

interface Props {
  expanded: boolean
  onToggle: () => void
  moreLabel?: string
  lessLabel?: string
  className?: string
}

// The last row of a capped list: a full-width button that shows more rows or
// hides them again.
export default function ListMore({
  expanded,
  onToggle,
  moreLabel = 'Mehr anzeigen',
  lessLabel = 'Weniger anzeigen',
  className
}: Props) {
  return (
    <li>
      <button
        type="button"
        data-ruido="tap"
        aria-expanded={expanded}
        onClick={onToggle}
        className={cn(
          'flex min-h-12 w-full cursor-pointer items-center justify-center px-4 py-2.5 text-sm text-muted transition-colors duration-200 ease-glide hover:bg-surface hover:text-foreground focus-visible:-outline-offset-2 md:px-5',
          className
        )}
      >
        {expanded ? lessLabel : moreLabel}
      </button>
    </li>
  )
}
