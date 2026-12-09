import { useEffect } from 'react'

// Touch screens have no hover: elements marked with data-scroll-focus get
// data-in-view while they cross the middle of the viewport, so the hover
// effects of the screenshots play while scrolling. Set only after mount, so
// the prerendered DOM is unchanged.
export default function useScrollFocus(pathname: string | undefined) {
  useEffect(() => {
    if (window.matchMedia('(hover: hover)').matches) {
      return
    }

    const elements = document.querySelectorAll<HTMLElement>(
      '[data-scroll-focus]'
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute('data-in-view', entry.isIntersecting)
        }
      },
      { rootMargin: '-40% 0px -40% 0px' }
    )

    for (const element of elements) {
      observer.observe(element)
    }

    return () => {
      observer.disconnect()

      for (const element of elements) {
        element.removeAttribute('data-in-view')
      }
    }
  }, [pathname])
}
