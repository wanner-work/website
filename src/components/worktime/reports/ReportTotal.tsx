import DurationFigure from '@/components/admin/figure/DurationFigure'
import Figure from '@/components/admin/figure/Figure'

interface Props {
  seconds: number
}

const DECIMAL = { minimumFractionDigits: 2, maximumFractionDigits: 2 }

// The total of the selection: the duration as the one dominant figure of
// the page, the decimal hours for invoicing quiet beside it.
export default function ReportTotal({ seconds }: Props) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 font-medium">
      <DurationFigure seconds={seconds} size="responsive" />
      <p className="flex items-baseline gap-1.5 text-sm leading-none font-normal text-muted">
        <Figure value={seconds / 3600} format={DECIMAL} size="body" />
        <span>Stunden</span>
      </p>
    </div>
  )
}
