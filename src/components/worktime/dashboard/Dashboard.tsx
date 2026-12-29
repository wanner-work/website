import TimerBar from '@/components/worktime/timer/TimerBar'
import PeriodSection from './PeriodSection'
import RecentEntries from './RecentEntries'

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <TimerBar />
      <PeriodSection />
      <RecentEntries />
    </div>
  )
}
