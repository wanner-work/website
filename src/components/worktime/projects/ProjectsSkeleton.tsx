import ListSkeleton from '@/components/admin/ui/ListSkeleton'
import Skeleton from '@/components/admin/ui/Skeleton'

// The first load of the catalog: two client headings, each with its framed
// list, at the same sizes and gaps as the real sections.
export default function ProjectsSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-10">
      {[0, 1].map((section) => (
        <div key={section}>
          <div className="mb-3 flex items-center gap-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-12" />
            <Skeleton className="ml-auto h-5 w-28" />
          </div>
          <ListSkeleton rows={section === 0 ? 3 : 2} />
        </div>
      ))}
    </div>
  )
}
