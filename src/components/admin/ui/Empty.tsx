import type { HTMLAttributes, ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  // One muted sentence, e.g. "Noch keine Projekte erfasst."
  title: string
  // 'inline' sits where the missing content starts; 'panel' centres it in a
  // fixed-height pane (empty master-detail).
  layout?: 'inline' | 'panel'
  // Optional single action below the sentence, always an outline button.
  children?: ReactNode
}

// The empty state: no frame, no icon, no heading. One muted sentence and at
// most one action. Pass role="status" when it answers typing or filtering.
export default function Empty({
  title,
  layout = 'inline',
  children,
  className,
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={cn(
        'flex flex-col gap-4',
        layout === 'panel'
          ? 'h-full min-h-40 items-center justify-center px-6 py-12 text-center'
          : 'items-start',
        className
      )}
    >
      <p className="text-sm text-muted">{title}</p>
      {children}
    </div>
  )
}
