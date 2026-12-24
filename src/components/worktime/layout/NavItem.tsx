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
      data-ruido="tap"
      activeOptions={{ exact: to === '/admin/worktime' }}
      className="flex shrink-0 items-center gap-2 border-b border-transparent whitespace-nowrap text-muted transition-colors duration-200 hover:text-foreground data-[status=active]:border-foreground data-[status=active]:text-foreground [&_svg]:size-3.5"
    >
      <Icon strokeWidth={1.5} />
      {label}
    </Link>
  )
}
