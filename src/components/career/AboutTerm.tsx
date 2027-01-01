import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

interface Props {
  // An external address, or the slug of a project on this site.
  href?: string
  slug?: string
  children: ReactNode
}

// A highlighted word in the about text that links on.
export default function AboutTerm({ href, slug, children }: Props) {
  const className =
    'text-foreground underline decoration-line decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-current'

  if (slug) {
    return (
      <Link to="/projects/$slug" params={{ slug }} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  )
}
