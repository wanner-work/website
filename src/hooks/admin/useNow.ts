import { useEffect, useState } from 'react'

// The current time, refreshed every `interval` milliseconds while `active`.
// Inactive, it is the time of the first render.
export default function useNow(active = true, interval = 1000) {
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    if (!active) {
      return
    }

    const timer = window.setInterval(() => setNow(Date.now()), interval)

    return () => window.clearInterval(timer)
  }, [active, interval])

  return now
}
