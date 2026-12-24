import { useEffect } from 'react'
import formatClock from '@/methods/worktime/format/formatClock'
import useTimer from './useTimer'

const title = 'worktime · wanner.work'

// Shows the running timer in the browser tab: "01:23:45 · Website".
export default function useTimerTitle() {
  const { running, elapsed } = useTimer()
  const label = running
    ? `${formatClock(elapsed)} · ${running.project.name}`
    : title

  useEffect(() => {
    document.title = label
  }, [label])
}
