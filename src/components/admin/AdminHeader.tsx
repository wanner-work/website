import { Link, useRouterState } from '@tanstack/react-router'
import Logo from '@/components/brand/Logo'
import APPS from '@/constants/APPS'

export default function AdminHeader() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname
  })
  const app = APPS.items.find((item) => pathname.startsWith(item.to))
  const signedIn = pathname !== '/admin/login'

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line px-4 md:px-6">
      <nav
        aria-label="Breadcrumb"
        className="flex min-w-0 items-center gap-2.5 text-sm"
      >
        <Link
          to="/"
          aria-label="wanner.work, website"
          className="group/home flex shrink-0 items-center gap-2.5 font-medium tracking-tight"
        >
          <span className="w-6 transition-transform duration-500 ease-glide group-hover/home:-translate-x-px group-hover/home:-translate-y-0.5">
            <Logo />
          </span>
          <span className="hidden sm:inline">wanner.work</span>
        </Link>
        <span aria-hidden="true" className="text-faint">
          /
        </span>
        <Link
          to="/admin"
          activeOptions={{ exact: true }}
          className="text-muted transition-colors duration-200 hover:text-foreground data-[status=active]:text-foreground"
        >
          Admin
        </Link>
        {app && (
          <>
            <span aria-hidden="true" className="text-faint">
              /
            </span>
            <Link to={app.to} className="truncate text-foreground">
              {app.name}
            </Link>
          </>
        )}
      </nav>
      <div className="flex shrink-0 items-center gap-5 text-sm">
        {signedIn && (
          <>
            {APPS.items.map(
              (item) => item.indicator && <item.indicator key={item.id} />
            )}
            <Link
              to="/admin/account"
              className="text-muted transition-colors duration-200 hover:text-foreground data-[status=active]:text-foreground"
            >
              Account
            </Link>
          </>
        )}
        <Link
          to="/"
          className="hidden text-muted transition-colors duration-200 hover:text-foreground sm:inline"
        >
          Website
        </Link>
      </div>
    </header>
  )
}
