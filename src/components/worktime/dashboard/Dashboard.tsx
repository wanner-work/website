import TimerBar from '@/components/worktime/timer/TimerBar'
import DistributionSection from './DistributionSection'
import OverviewSection from './OverviewSection'
import RecentEntries from './RecentEntries'
import WeekHero from './WeekHero'

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-6">
        <WeekHero />
        <TimerBar />
      </div>
      <div className="grid grid-cols-1 gap-x-10 gap-y-12 xl:grid-cols-12">
        <OverviewSection className="xl:col-span-7" />
        <DistributionSection className="xl:col-span-5" />
        <RecentEntries className="xl:col-span-12" />
      </div>
    </div>
  )
}
