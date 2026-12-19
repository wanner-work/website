import { Link } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'

interface Props {
  to: string
  label: string
  icon: LucideIcon
}

export default function NavItem({ to, label, icon: Icon }: Props) {
  return (
    <Link
      to={to}
      title={label}
      aria-label={label}
      data-ruido="tap"
      activeOptions={{ exact: to === '/' }}
      className="group relative inline-flex size-12 items-center justify-center rounded-full border border-line bg-raised text-muted transition duration-300 ease-glide hover:text-foreground data-[status=active]:border-transparent data-[status=active]:bg-linear-to-br data-[status=active]:from-accent data-[status=active]:to-accent-strong data-[status=active]:text-accent-foreground data-[status=active]:shadow-lg data-[status=active]:shadow-accent/25 [&_svg]:size-5"
    >
      <Icon strokeWidth={1.75} />
      <span className="pointer-events-none absolute left-full z-20 ml-3 hidden rounded-full bg-inverse px-3 py-1 text-xs whitespace-nowrap text-inverse-foreground opacity-0 transition group-hover:opacity-100 md:block">
        {label}
      </span>
    </Link>
  )
}
