import PALETTE_CLASSES from '@/constants/worktime/PALETTE_CLASSES'
import cn from '@/methods/ui/cn'
import type ProjectColor from '@/types/worktime/ProjectColor'

interface Props {
  color: ProjectColor
  size?: 'sm' | 'md'
  pulse?: boolean
}

export default function ProjectDot({ color, size = 'sm', pulse }: Props) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block shrink-0',
        size === 'sm' ? 'size-2' : 'size-3',
        PALETTE_CLASSES[color].bg,
        pulse && 'animate-pulse-dot'
      )}
    />
  )
}
