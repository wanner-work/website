import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../../admin/ui/Button'

interface Props {
  label: string
  onPrevious: () => void
  onNext: () => void
  onToday?: () => void
}

export default function PeriodNav({
  label,
  onPrevious,
  onNext,
  onToday
}: Props) {
  return (
    <div className="flex items-center gap-1">
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Zurück"
        onClick={onPrevious}
      >
        <ChevronLeft />
      </Button>
      <span className="min-w-48 text-center text-sm tabular-nums">{label}</span>
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Weiter"
        onClick={onNext}
      >
        <ChevronRight />
      </Button>
      {onToday && (
        <Button size="sm" variant="ghost" onClick={onToday}>
          Heute
        </Button>
      )}
    </div>
  )
}
