import TimerBar from '@/components/worktime/timer/TimerBar'
import DistributionCard from './DistributionCard'
import OverviewCard from './OverviewCard'
import RecentEntries from './RecentEntries'
import WeekHero from './WeekHero'

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        <WeekHero />
        <TimerBar />
      </div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <OverviewCard className="xl:col-span-7" />
        <DistributionCard className="xl:col-span-5" />
        <RecentEntries className="xl:col-span-12" />
      </div>
    </div>
  )
}
