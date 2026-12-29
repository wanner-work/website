import { Link } from '@tanstack/react-router'

interface Props {
  to: string
  label: string
}

export default function NavItem({ to, label }: Props) {
  return (
    <Link
      to={to}
      data-ruido="tap"
      activeOptions={{ exact: to === '/admin/worktime' }}
      className="flex shrink-0 items-center border-b border-transparent whitespace-nowrap text-muted transition-colors duration-200 hover:text-foreground data-[status=active]:border-foreground data-[status=active]:text-foreground"
    >
      {label}
    </Link>
  )
}
