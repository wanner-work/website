import AboutTerm from '@/components/career/AboutTerm'
import CAREER from '@/constants/CAREER'

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid scroll-mt-4 gap-8 border-t border-line px-4 py-14 md:grid-cols-12 md:gap-6 md:px-6 md:py-24"
    >
      <h2 id="about-title" className="text-body font-medium md:col-span-4">
        About
      </h2>
      <p className="max-w-2xl text-lead font-medium text-balance text-muted md:col-span-8 md:text-statement">
        I spent nine years building web platforms at{' '}
        <AboutTerm href={CAREER.clavis}>clavis IT ag</AboutTerm>. Now I study
        theology at the{' '}
        <AboutTerm href={CAREER.seminary}>
          Seminar für biblische Theologie
        </AboutTerm>
        , where I’m updating the IT systems and building{' '}
        <AboutTerm slug="hub">Hub</AboutTerm>. On the side, I work on{' '}
        <AboutTerm slug="rotion">Rotion</AboutTerm> and{' '}
        <AboutTerm slug="rules">Rules</AboutTerm>.
      </p>
    </section>
  )
}
