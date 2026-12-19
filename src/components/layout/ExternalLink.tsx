import type { ReactNode } from 'react'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRightIcon'

interface Props {
  href: string
  children: ReactNode
}

export default function ExternalLink({ href, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group/link inline-flex items-center gap-1 text-muted transition-colors duration-200 hover:text-foreground"
    >
      <span className="relative after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-glide group-hover/link:after:origin-left group-hover/link:after:scale-x-100">
        {children}
      </span>
      <span className="size-2.5 transition-transform duration-300 ease-glide group-hover/link:translate-x-px group-hover/link:-translate-y-px">
        <ArrowUpRightIcon className="size-full" />
      </span>
    </a>
  )
}
