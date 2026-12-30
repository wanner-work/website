import { Link } from '@tanstack/react-router'
import type { PointerEvent, ReactNode } from 'react'

interface Props {
  id: string
  // An external address, or the slug of a project on this site.
  href?: string
  slug?: string
  children: ReactNode
  onActivate: (id: string | null) => void
}

// A highlighted word in the about text: it links on, and while pointed at or
// focused it turns the figure next to the text to its own drawing.
export default function AboutTerm({
  id,
  href,
  slug,
  children,
  onActivate
}: Props) {
  // A tap keeps the drawing until the next one; a mouse lets go on leave.
  const handleLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      onActivate(null)
    }
  }

  const events = {
    onPointerEnter: () => onActivate(id),
    onPointerLeave: handleLeave,
    onFocus: () => onActivate(id),
    onBlur: () => onActivate(null)
  }

  if (slug) {
    return (
      <Link
        to="/projects/$slug"
        params={{ slug }}
        className="text-foreground underline decoration-line decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-current"
        {...events}
      >
        {children}
      </Link>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-foreground underline decoration-line decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-current"
      {...events}
    >
      {children}
    </a>
  )
}
