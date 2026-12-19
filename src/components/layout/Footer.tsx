import Hatch from '@/components/brand/Hatch'
import ExternalLink from '@/components/layout/ExternalLink'
import MailLink from '@/components/layout/MailLink'
import SITE from '@/constants/SITE'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="h-6 border-b border-line">
        <Hatch />
      </div>
      <div className="flex flex-col gap-8 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6 md:py-12">
        <div className="flex items-center gap-4.5">
          <span className="relative shrink-0 p-1.25 text-faint">
            <img
              src="/brand/jonas-wanner.webp"
              alt=""
              width={70}
              height={84}
              loading="lazy"
            />
            <span className="absolute top-0 left-0 size-2 border-t border-l" />
            <span className="absolute top-0 right-0 size-2 border-t border-r" />
            <span className="absolute bottom-0 left-0 size-2 border-b border-l" />
            <span className="absolute right-0 bottom-0 size-2 border-r border-b" />
          </span>
          <p className="text-sm">
            <span className="block text-base font-medium">{SITE.author}</span>
            <span className="text-muted">{SITE.role}</span>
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
