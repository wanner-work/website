import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import { Info } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import TooltipContent from './TooltipContent'

interface Props {
  // The explanation that would otherwise be a sublabel on the page.
  children: ReactNode
  // Names what the explanation is about, e.g. «Wochenmuster».
  label: string
  side?: 'top' | 'right' | 'bottom' | 'left'
  // `icon` is the quiet icon beside a text; `button` a filled square beside
  // a primary button, as high as it (the PDF report).
  variant?: 'icon' | 'button'
}

// The info icon beside a heading, label or value. Hover, focus or a tap
// shows the explanation; on a tap it stays until an outside press or
// Escape.
export default function InfoTip({
  children,
  label,
  side = 'top',
  variant = 'icon'
}: Props) {
  const [open, setOpen] = useState(false)

  return (
    <TooltipPrimitive.Root open={open} onOpenChange={setOpen}>
      <TooltipPrimitive.Trigger
        closeOnClick={false}
        render={
          <button
            type="button"
            aria-label={`Info zu ${label}`}
            onClick={() => setOpen(true)}
            className={
              variant === 'button'
                ? 'inline-flex aspect-square min-h-11 shrink-0 cursor-pointer items-center justify-center self-stretch bg-foreground text-background transition outline-none hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground [&_svg]:size-4'
                : 'inline-flex size-6 shrink-0 cursor-pointer items-center justify-center self-center align-middle text-faint transition outline-none hover:text-foreground focus-visible:text-foreground pointer-coarse:size-11 [&_svg]:size-3.5'
            }
          />
        }
      >
        <Info aria-hidden="true" />
      </TooltipPrimitive.Trigger>
      <TooltipContent side={side}>{children}</TooltipContent>
    </TooltipPrimitive.Root>
  )
}
