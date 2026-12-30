import { Link } from '@tanstack/react-router'
import Logo from '@/components/brand/Logo'
import ExternalLink from '@/components/layout/ExternalLink'
import MailLink from '@/components/layout/MailLink'
import SITE from '@/constants/SITE'

export default function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-line px-4 md:px-6">
      <Link
        to="/"
        activeOptions={{ exact: true }}
        aria-label="wanner.work, home"
        className="group/home flex items-center gap-2.5 text-sm font-medium tracking-tight"
      >
        <span className="w-6 transition-transform duration-500 ease-glide group-hover/home:-translate-x-px group-hover/home:-translate-y-0.5">
          <Logo />
        </span>
        wanner.work
      </Link>
      <nav aria-label="Main" className="flex items-center gap-5 text-sm">
        <Link
          to="/"
          activeOptions={{ exact: true }}
          hash="work"
          className="text-muted transition-colors duration-200 hover:text-foreground"
        >
          Work
        </Link>
        <Link
          to="/"
          activeOptions={{ exact: true }}
          hash="about"
          className="text-muted transition-colors duration-200 hover:text-foreground"
        >
          About
        </Link>
        <MailLink>Contact</MailLink>
        <ExternalLink href={SITE.github}>GitHub</ExternalLink>
      </nav>
    </header>
  )
}
