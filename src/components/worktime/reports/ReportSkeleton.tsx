import ListSkeleton from '@/components/admin/ui/ListSkeleton'
import Skeleton from '@/components/admin/ui/Skeleton'
import TableSkeleton from '@/components/admin/ui/TableSkeleton'

// One calm skeleton for the whole report: the total, the chart area and the
// project table at the heights of the loaded content.
export default function ReportSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-10">
      <div className="flex items-baseline gap-4">
        <Skeleton className="h-11 w-36 md:h-18 md:w-52" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="border-t border-line pt-5">
        <div className="mb-5 flex h-8 items-center">
          <Skeleton className="h-5 w-24" />
        </div>
        <Skeleton className="h-chart w-full" />
      </div>
      <div className="border-t border-line pt-5">
        <div className="mb-5 flex h-8 items-center">
          <Skeleton className="h-5 w-32" />
        </div>
        <div className="max-md:hidden">
          <TableSkeleton rows={4} columns={4} cue />
        </div>
        <div className="md:hidden">
          <ListSkeleton rows={4} />
        </div>
      </div>
    </div>
  )
}
