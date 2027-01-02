import Skeleton from '@/components/admin/ui/Skeleton'

export default function BillSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-10">
      <Skeleton className="h-10 w-64" />
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3].map((field) => (
          <Skeleton key={field} className="h-16" />
        ))}
      </div>
      <Skeleton className="h-48" />
    </div>
  )
}
