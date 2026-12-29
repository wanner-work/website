import type { ReactNode, TableHTMLAttributes } from 'react'
import cn from '@/methods/ui/cn'

interface Props extends Omit<
  TableHTMLAttributes<HTMLTableElement>,
  'className'
> {
  // 'fixed' keeps the widths of colgroup / first row exact.
  layout?: 'fixed' | 'auto'
  // Framed list shown below md instead of the table (see TableRow docs).
  mobile?: ReactNode
  className?: string
}

// A framed table: one hairline frame, a quiet header row for the columns and
// hairline rows. Only visible from md when `mobile` is given; render a `List`
// there so phones get the same framed rows as the rest of the admin.
// Column widths come from a `<colgroup>` (layout="fixed", the default).
export default function Table({
  layout = 'fixed',
  mobile,
  children,
  className,
  ...props
}: Props) {
  return (
    <>
      <div className={cn(mobile ? 'max-md:hidden' : undefined, className)}>
        <div className="overflow-x-auto border border-line">
          <table
            {...props}
            className={cn(
              'w-full border-collapse text-sm',
              layout === 'fixed' ? 'table-fixed' : 'table-auto'
            )}
          >
            {children}
          </table>
        </div>
      </div>
      {mobile && <div className="md:hidden">{mobile}</div>}
    </>
  )
}
