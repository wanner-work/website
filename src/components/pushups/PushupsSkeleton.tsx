import Skeleton from '@/components/admin/ui/Skeleton'

// The first load of the page: the frame of the board with its rows, text
// sized bars inside.
export default function PushupsSkeleton() {
  return (
    <div aria-hidden="true" className="border border-line">
      <div className="px-4 py-5 md:px-6 md:py-6">
        <div className="flex min-h-11 items-center">
          <Skeleton className="h-5 w-48" />
        </div>
        <Skeleton className="mt-6 h-18 w-64 md:mt-8" />
        <Skeleton className="mt-6 h-2 w-full" />
      </div>
      <div className="h-14 border-t border-line max-md:h-42" />
      <div className="grid grid-cols-3 divide-x divide-line border-t border-line">
        {[0, 1, 2].map((index) => (
          <div key={index} className="px-4 py-4 md:px-6">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="mt-1 h-7 w-12" />
          </div>
        ))}
      </div>
    </div>
  )
}
