import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import SITE from '@/constants/SITE'
import getPageMeta from '@/methods/meta/getPageMeta'
import getStaticPaths from '@/methods/meta/getStaticPaths'
import renderHead from '@/methods/meta/renderHead'
import createApplicationRouter from '@/methods/routing/createApplicationRouter'

// Entry for the prerender step (scripts/prerender.ts). Renders one path to
// static HTML that the client hydrates.
export const paths = getStaticPaths()

export async function render(pathname: string) {
  const router = createApplicationRouter({
    history: createMemoryHistory({ initialEntries: [pathname] }),
    origin: SITE.url
  })

  await router.load()

  const meta = getPageMeta(pathname)
  const html = renderToString(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  )

  return { html, head: renderHead(meta), found: meta.found }
}
