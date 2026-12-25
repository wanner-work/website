import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  label: string
  onPrevious: () => void
  onNext: () => void
  onToday?: () => void
}

const cell =
  'flex h-11 cursor-pointer items-center justify-center bg-background text-muted transition duration-200 ease-glide hover:bg-surface hover:text-foreground [&_svg]:size-3.5'

// Back, the period and forward as joined cells of a FilterBar.
export default function PeriodNav({
  label,
  onPrevious,
  onNext,
  onToday
}: Props) {
  return (
    <div className="flex gap-px">
      <button
        type="button"
        data-ruido=""
        aria-label="Zurück"
        onClick={onPrevious}
        className={`${cell} w-11`}
      >
        <ChevronLeft />
      </button>
      <span className="flex h-11 w-64 shrink-0 items-center justify-center bg-background px-4 text-sm whitespace-nowrap tabular-nums">
        {label}
      </span>
      <button
        type="button"
        data-ruido=""
        aria-label="Weiter"
        onClick={onNext}
        className={`${cell} w-11`}
      >
        <ChevronRight />
      </button>
      {onToday && (
        <button
          type="button"
          data-ruido=""
          onClick={onToday}
          className={`${cell} px-4 text-sm`}
        >
          Heute
        </button>
      )}
    </div>
  )
}
