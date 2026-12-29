import { useEffect, useState } from 'react'

// The part of the screen visible above the software keyboard, in CSS
// pixels. Fixed overlays on phones end exactly at the keyboard, which iOS
// does not do for `dvh`. Listens only while active.
export default function useVisualViewport(active: boolean) {
  const [viewport, setViewport] = useState(() =>
    typeof window === 'undefined'
      ? { top: 0, height: 0 }
      : {
          top: window.visualViewport?.offsetTop ?? 0,
          height: window.visualViewport?.height ?? window.innerHeight
        }
  )

  useEffect(() => {
    if (!active) {
      return
    }

    const update = () => {
      setViewport({
        top: window.visualViewport?.offsetTop ?? 0,
        height: window.visualViewport?.height ?? window.innerHeight
      })
    }

    update()
    window.visualViewport?.addEventListener('resize', update)
    window.visualViewport?.addEventListener('scroll', update)
    window.addEventListener('resize', update)

    return () => {
      window.visualViewport?.removeEventListener('resize', update)
      window.visualViewport?.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [active])

  return viewport
}
