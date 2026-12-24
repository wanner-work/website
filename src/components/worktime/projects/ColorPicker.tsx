import PALETTE from '@/constants/worktime/PALETTE'
import PALETTE_CLASSES from '@/constants/worktime/PALETTE_CLASSES'
import cn from '@/methods/ui/cn'
import type ProjectColor from '@/types/worktime/ProjectColor'

interface Props {
  value: ProjectColor
  onChange: (color: ProjectColor) => void
}

export default function ColorPicker({ value, onChange }: Props) {
  return (
    <div role="radiogroup" aria-label="Farbe" className="flex flex-wrap gap-2">
      {(Object.keys(PALETTE) as ProjectColor[]).map((color) => (
        <button
          key={color}
          type="button"
          role="radio"
          aria-checked={color === value}
          aria-label={PALETTE[color].label}
          title={PALETTE[color].label}
          data-ruido="select"
          onClick={() => onChange(color)}
          className={cn(
            'size-8 cursor-pointer ring-offset-2 ring-offset-background transition duration-200 ease-glide hover:scale-110',
            PALETTE_CLASSES[color].bg,
            color === value && cn('ring-2', PALETTE_CLASSES[color].ring)
          )}
        />
      ))}
    </div>
  )
}
