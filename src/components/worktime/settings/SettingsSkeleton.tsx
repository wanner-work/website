import Skeleton from '@/components/admin/ui/Skeleton'

// The first load of the Worktime settings page: the two sections in the
// same two-column grid and row rhythm as the real page.
export default function SettingsSkeleton() {
  return (
    <div aria-hidden="true" className="border-b border-line">
      <div className="grid gap-6 border-t border-line py-10 md:grid-cols-3 md:gap-10">
        <Skeleton className="h-5 w-20" />
        <div className="flex flex-col md:col-span-2">
          {[0, 1].map((row) => (
            <div
              key={row}
              className="flex flex-col gap-y-3 border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-9 w-full sm:w-56" />
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-6 border-t border-line py-10 md:grid-cols-3 md:gap-10">
        <Skeleton className="h-5 w-20" />
        <div className="flex flex-col md:col-span-2">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="flex flex-col gap-y-3 border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-10 w-full sm:w-72" />
            </div>
          ))}
          <div className="flex flex-col gap-y-3 pt-5 sm:flex-row sm:justify-between">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-24 w-full sm:w-72" />
          </div>
        </div>
      </div>
    </div>
  )
}
