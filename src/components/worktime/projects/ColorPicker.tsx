import { Check } from 'lucide-react'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import PALETTE from '@/constants/worktime/PALETTE'
import PALETTE_CLASSES from '@/constants/worktime/PALETTE_CLASSES'
import cn from '@/methods/ui/cn'
import type ProjectColor from '@/types/worktime/ProjectColor'

interface Props {
  value: ProjectColor
  onChange: (color: ProjectColor) => void
}

// The curated palette as square swatches. The chosen colour carries a ring
// around the swatch; each swatch names its colour in a tooltip.
export default function ColorPicker({ value, onChange }: Props) {
  return (
    <div
      role="radiogroup"
      aria-label="Farbe"
      className="flex flex-wrap items-center gap-0.5"
    >
      {(Object.keys(PALETTE) as ProjectColor[]).map((color) => {
        const selected = color === value

        return (
          <Tooltip key={color} content={PALETTE[color].label}>
            <button
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={PALETTE[color].label}
              data-ruido="select"
              onClick={() => onChange(color)}
              className="group flex size-11 cursor-pointer items-center justify-center outline-none md:size-8"
            >
              <span
                className={cn(
                  'flex size-6 items-center justify-center transition duration-200 ease-glide',
                  PALETTE_CLASSES[color].bg,
                  selected
                    ? 'ring-2 ring-foreground ring-offset-2 ring-offset-background'
                    : 'group-focus-visible:ring-2 group-focus-visible:ring-foreground group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background'
                )}
              >
                {selected && (
                  <Check
                    aria-hidden="true"
                    strokeWidth={3}
                    className="size-3.5 text-foreground"
                  />
                )}
              </span>
            </button>
          </Tooltip>
        )
      })}
    </div>
  )
}
