import { useState } from 'react'
import AboutFigure from '@/components/career/AboutFigure'
import AboutTerm from '@/components/career/AboutTerm'
import CAREER from '@/constants/CAREER'

export default function AboutSection() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid scroll-mt-4 gap-10 border-t border-line px-4 py-14 md:grid-cols-12 md:gap-6 md:px-6 md:py-20"
    >
      <div className="flex flex-col md:col-span-6 md:col-start-7 md:row-start-1">
        <h2 id="about-title" className="text-body font-medium">
          About
        </h2>
        <p className="mt-6 text-lead font-medium text-pretty text-muted md:mt-10 md:text-statement">
          For nine years I built enterprise web at{' '}
          <AboutTerm
            id="clavis"
            href={CAREER.clavis.href}
            onActivate={setActive}
          >
            clavis IT
          </AboutTerm>
          : portals, platforms and the tools to build them faster. Now I study
          theology at the{' '}
          <AboutTerm
            id="seminary"
            href={CAREER.seminary.href}
            onActivate={setActive}
          >
            Seminar für biblische Theologie
          </AboutTerm>
          , renew its IT and build{' '}
          <AboutTerm id="hub" slug="hub" onActivate={setActive}>
            Hub
          </AboutTerm>
          .
        </p>
      </div>
      <div
        data-reveal="rise"
        className="md:col-span-5 md:col-start-1 md:row-start-1 md:max-w-md"
      >
        <AboutFigure active={active} />
      </div>
    </section>
  )
}
