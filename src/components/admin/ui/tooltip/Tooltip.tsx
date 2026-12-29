import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import type { ReactElement, ReactNode } from 'react'
import TooltipContent from './TooltipContent'

interface Props {
  // The short explanation.
  content: ReactNode
  // The trigger element; the tooltip's behaviour is merged into it.
  children: ReactElement
  side?: 'top' | 'right' | 'bottom' | 'left'
  // Overrides the provider's hover delay.
  delay?: number
  open?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
}

// A short hint for icon-only controls and small labels. Opens on hover,
// focus and tap; closes on an outside press or Escape.
export default function Tooltip({
  content,
  children,
  side = 'top',
  delay,
  open,
  onOpenChange,
  disabled
}: Props) {
  return (
    <TooltipPrimitive.Root
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
    >
      <TooltipPrimitive.Trigger
        render={children}
        closeOnClick={false}
        delay={delay}
      />
      <TooltipContent side={side}>{content}</TooltipContent>
    </TooltipPrimitive.Root>
  )
}
