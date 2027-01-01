import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import SITE from '@/constants/SITE'
import getPageMeta from '@/methods/meta/getPageMeta'
import isAdminPath from '@/methods/meta/isAdminPath'
import renderAdminHead from '@/methods/meta/renderAdminHead'
import renderHead from '@/methods/meta/renderHead'
import createApplicationRouter from '@/methods/routing/createApplicationRouter'

// The `ssr` service of Nitro. index.html calls it for every page and puts
// `head` and `html` into the template. Website pages are rendered here (and
// prerendered at build time); /admin is a client-only app, so it gets an
// empty root that src/main.tsx renders into.
async function render(pathname: string) {
  if (isAdminPath(pathname)) {
    return {
      head: renderAdminHead(pathname),
      html: '',
      status: 200
    }
  }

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

  return {
    head: renderHead(meta),
    html,
    status: meta.found ? 200 : 404
  }
}

export default {
  async fetch(request: Request) {
    return Response.json(await render(new URL(request.url).pathname))
  }
}
