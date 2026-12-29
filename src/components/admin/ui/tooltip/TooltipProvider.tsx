import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import type { ReactNode } from 'react'

interface Props {
  children?: ReactNode
  // Hover delay in ms before a tooltip opens.
  delay?: number
}

// Mount once around the admin. Hovered tooltips wait a short moment; after
// one tooltip is open, the neighbouring ones open instantly.
export default function TooltipProvider({ children, delay = 200 }: Props) {
  return (
    <TooltipPrimitive.Provider delay={delay}>
      {children}
    </TooltipPrimitive.Provider>
  )
}
