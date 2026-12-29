import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import type { ReactNode } from 'react'
import cn from '@/methods/ui/cn'

interface Props {
  children: ReactNode
  side?: 'top' | 'right' | 'bottom' | 'left'
  // Extra positioning context, e.g. for a narrower max width.
  className?: string
}

// The floating bubble of a tooltip: inverted (foreground on background) so
// it stands apart from the page, square, with a small arrow.
export default function TooltipContent({
  children,
  side = 'top',
  className
}: Props) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        side={side}
        sideOffset={6}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            'w-fit max-w-xs origin-(--transform-origin) bg-foreground px-2.5 py-1.5 text-xs leading-4 text-background shadow-md outline-none transition duration-150 ease-glide data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none',
            className
          )}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-2 rotate-45 bg-foreground data-[side=top]:-bottom-1 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}
