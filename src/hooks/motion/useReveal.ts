import { useEffect } from 'react'

// Hides elements marked with data-reveal that start below the fold and shows
// them once they scroll into view. Content above the fold is never hidden, so
// the prerendered page stays visible before and after hydration.
export default function useReveal(pathname: string | undefined) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const elements = document.querySelectorAll<HTMLElement>(
      '[data-reveal]:not([data-reveal-state="shown"])'
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal-state', 'shown')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    )

    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) {
        element.dataset.revealState = 'shown'
        continue
      }

      element.dataset.revealState = 'hidden'
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [pathname])
}
