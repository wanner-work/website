import { useState } from 'react'
import CareerEntry from '@/components/career/CareerEntry'
import CareerTimeline from '@/components/career/CareerTimeline'
import Portrait from '@/components/career/Portrait'
import CAREER from '@/constants/CAREER'

export default function AboutSection() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid scroll-mt-4 gap-8 overflow-x-clip border-t border-line px-4 py-14 md:grid-cols-12 md:gap-6 md:px-6 md:py-20"
    >
      <div className="md:col-span-4">
        <div className="flex items-start justify-between gap-6 md:sticky md:top-8 md:flex-col md:justify-start md:gap-8">
          <div>
            <h2 id="about-title" className="text-body font-medium">
              About
            </h2>
            <p className="mt-1 max-w-xs text-body text-pretty text-muted">
              Enterprise web, then theology.
            </p>
          </div>
          <Portrait />
        </div>
      </div>
      <div className="md:col-span-8">
        <div data-reveal="rise" className="mb-10">
          <CareerTimeline active={active} onActivate={setActive} />
        </div>
        <ol className="border-b border-line">
          {CAREER.places.map((place) => (
            <CareerEntry key={place.id} place={place} onActivate={setActive} />
          ))}
        </ol>
      </div>
    </section>
  )
}
