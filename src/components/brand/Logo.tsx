import LOGO from '@/constants/LOGO'
import cn from '@/methods/ui/cn'

interface Props {
  className?: string
}

export default function Logo({ className }: Props) {
  return (
    <svg
      viewBox={`0 0 ${LOGO.width} ${LOGO.height}`}
      aria-hidden
      className={cn('fill-current', className)}
    >
      {LOGO.paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  )
}
