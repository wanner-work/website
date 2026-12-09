import ExternalLink from '@/components/layout/ExternalLink'
import MailLink from '@/components/layout/MailLink'
import SITE from '@/constants/SITE'

export default function Intro() {
  return (
    <section className="grid gap-8 border-b border-line px-4 py-14 md:grid-cols-12 md:gap-6 md:px-6 md:py-24">
      <div className="motion-safe:animate-rise md:col-span-4">
        <h1 className="text-body font-medium">{SITE.author}</h1>
        <p className="text-body text-muted">{SITE.role}</p>
      </div>
      <div className="motion-safe:animate-rise-late md:col-span-8">
        <p className="max-w-2xl text-lead font-medium text-balance md:text-statement">
          I build software with a clear shape.{' '}
          <span className="text-muted">
            Tools, websites, apps and platforms, every line drawn on purpose.
          </span>
        </p>
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 font-mono text-meta sm:grid-cols-4">
          <div>
            <dt className="text-faint">Based in</dt>
            <dd className="mt-1">Switzerland</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-faint">Contact</dt>
            <dd className="mt-1">
              <MailLink />
            </dd>
          </div>
          <div>
            <dt className="text-faint">Elsewhere</dt>
            <dd className="mt-1">
              <ExternalLink href={SITE.github}>GitHub</ExternalLink>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
