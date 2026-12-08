import Hatch from '@/components/brand/Hatch'
import Logo from '@/components/brand/Logo'
import ExternalLink from '@/components/layout/ExternalLink'
import MailLink from '@/components/layout/MailLink'
import SITE from '@/constants/SITE'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="h-6 border-b border-line">
        <Hatch />
      </div>
      <div className="flex flex-col gap-8 px-4 py-10 md:flex-row md:items-end md:justify-between md:px-6 md:py-12">
        <div className="flex items-center gap-3">
          <span className="w-7">
            <Logo />
          </span>
          <p className="text-sm">
            {SITE.author}
            <span className="text-muted">, sharp edges, solid core</span>
          </p>
        </div>
        <div className="flex items-center gap-6 font-mono text-meta">
          <MailLink />
          <ExternalLink href={SITE.github}>{SITE.githubLabel}</ExternalLink>
        </div>
      </div>
    </footer>
  )
}
