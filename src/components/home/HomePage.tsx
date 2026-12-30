import Hatch from '@/components/brand/Hatch'
import AboutSection from '@/components/career/AboutSection'
import Hero from '@/components/hero/Hero'
import Intro from '@/components/home/Intro'
import WorkSection from '@/components/home/WorkSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <div className="h-10 border-b border-line">
        <Hatch />
      </div>
      <WorkSection />
      <AboutSection />
    </>
  )
}
