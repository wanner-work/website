import { useEffect, useRef, useState } from 'react'

// Marks a save as done for a moment: `saved` turns true and back to false
// after `duration` ms, with the timer cleaned up on unmount.
export default function useSavedFeedback(duration = 1500) {
  const [saved, setSaved] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
    },
    []
  )

  const mark = () => {
    window.clearTimeout(timer.current)
    setSaved(true)
    timer.current = window.setTimeout(() => setSaved(false), duration)
  }

  return { saved, mark }
}
