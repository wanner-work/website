import cn from '@/methods/ui/cn'

interface Props {
  // Plays the burst once per new value; without it only the check is shown.
  burst?: number
  className?: string
}

const RAYS = Array.from({ length: 12 }, (_, index) => index * 30)

// The mark of a finished day: a check drawn in one stroke. With `burst`,
// hairlines shoot out from it like the construction lines of the logo and
// a square opens around it. Reduced motion shows the check only.
export default function Celebration({ burst, className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex size-12 shrink-0 items-center justify-center md:size-16',
        className
      )}
    >
      {/* A keyed list, so a new burst mounts fresh elements and replays. */}
      {burst !== undefined &&
        [burst].map((key) => (
          <span key={key} className="absolute inset-0 motion-reduce:hidden">
            {RAYS.map((angle) => (
              <span
                key={angle}
                className="absolute top-1/2 left-1/2 h-px w-8 origin-left animate-ray bg-current"
                style={{ '--angle': `${angle}deg` }}
              />
            ))}
            <span className="absolute inset-0 animate-open border border-current" />
          </span>
        ))}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="size-full"
      >
        <path
          d="M4 12.5 9.5 18 20 6"
          pathLength={1}
          className={cn(burst !== undefined && 'motion-safe:animate-draw')}
        />
      </svg>
    </span>
  )
}
