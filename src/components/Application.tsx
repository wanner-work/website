import { Outlet, useRouterState } from '@tanstack/react-router'
import { Analytics } from '@vercel/analytics/react'
import type { ReactNode } from 'react'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import usePageMeta from '@/hooks/meta/usePageMeta'
import useReveal from '@/hooks/motion/useReveal'
import useScrollFocus from '@/hooks/motion/useScrollFocus'

interface Props {
  children?: ReactNode
}

export default function Application({ children }: Props) {
  const pathname = useRouterState({
    select: (state) => state.resolvedLocation?.pathname
  })

  usePageMeta(pathname)
  useReveal(pathname)
  useScrollFocus(pathname)

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-page flex-col border-line wide:border-x">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-foreground focus:px-3 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <Header />
      <main id="content" className="flex-1">
        {children ?? <Outlet />}
      </main>
      <Footer />
      <Analytics />
    </div>
  )
}
