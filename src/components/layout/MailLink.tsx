import type { ReactNode } from 'react'
import SITE from '@/constants/SITE'

interface Props {
  children?: ReactNode
}

export default function MailLink({ children }: Props) {
  return (
    <a
      href={`mailto:${SITE.email}`}
      className="group/link inline-flex items-center text-muted transition-colors duration-200 hover:text-foreground"
    >
      <span className="relative after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-glide group-hover/link:after:origin-left group-hover/link:after:scale-x-100">
        {children ?? SITE.email}
      </span>
    </a>
  )
}
