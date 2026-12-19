import PALETTE_CLASSES from '@/constants/PALETTE_CLASSES'
import cn from '@/methods/ui/cn'
import type ProjectColor from '@/types/ProjectColor'

interface Props {
  color: ProjectColor
  size?: 'sm' | 'md'
}

export default function ProjectDot({ color, size = 'sm' }: Props) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block shrink-0 rounded-full',
        size === 'sm' ? 'size-2' : 'size-3',
        PALETTE_CLASSES[color].bg
      )}
    />
  )
}
