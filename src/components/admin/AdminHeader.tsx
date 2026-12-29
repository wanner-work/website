import { Link, useRouterState } from '@tanstack/react-router'
import LoadingBar from '@/components/admin/LoadingBar'
import Logo from '@/components/brand/Logo'
import APPS from '@/constants/APPS'

export default function AdminHeader() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname
  })
  const app = APPS.items.find((item) => pathname.startsWith(item.to))
  const signedIn = pathname !== '/admin/login'
  const link =
    'text-muted transition-colors duration-200 hover:text-foreground data-[status=active]:text-foreground'

  return (
    <header className="relative flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line px-4 sm:gap-4 md:px-6">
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
        <span aria-hidden="true" className="hidden text-faint sm:inline">
          /
        </span>
        <Link
          to="/admin"
          activeOptions={{ exact: true }}
          className={`hidden sm:inline ${link}`}
        >
          Admin
        </Link>
        {app && (
          <>
            <span aria-hidden="true" className="hidden text-faint sm:inline">
              /
            </span>
            <Link to={app.to} className="truncate text-foreground">
              {app.name}
            </Link>
          </>
        )}
      </nav>
      <div className="flex shrink-0 items-center gap-3 text-sm sm:gap-5">
        {signedIn && (
          <>
            {APPS.items.map(
              (item) => item.indicator && <item.indicator key={item.id} />
            )}
            <Link to="/admin/settings" className={link}>
              Settings
            </Link>
            <Link to="/admin/account" className={link}>
              Account
            </Link>
          </>
        )}
        <Link to="/" className={`hidden sm:inline ${link}`}>
          Website
        </Link>
      </div>
      <LoadingBar />
    </header>
  )
}
