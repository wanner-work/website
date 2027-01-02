import { Link, useRouterState } from '@tanstack/react-router'
import NAVIGATION from '@/constants/invoices/NAVIGATION'
import cn from '@/methods/ui/cn'

// The tabs of Invoices: plain underlined text, like in Worktime.
export default function Navigation() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname
  })
  const other = NAVIGATION.others.find((item) => pathname.startsWith(item.to))
  const active = other ?? NAVIGATION.bills

  return (
    <div className="flex h-12 shrink-0 items-stretch border-b border-line px-4 md:px-6">
      <nav
        aria-label="Invoices"
        className="-mb-px flex min-w-0 flex-1 items-stretch gap-5 overflow-x-auto pr-4 text-sm md:gap-6 md:pr-0"
      >
        {[NAVIGATION.bills, ...NAVIGATION.others].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            data-ruido="tap"
            className={cn(
              'flex shrink-0 items-center border-b whitespace-nowrap transition-colors duration-200 hover:text-foreground',
              item.to === active.to
                ? 'border-foreground text-foreground'
                : 'border-transparent text-muted'
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
