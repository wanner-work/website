import { RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import createApplicationRouter from '@/methods/routing/createApplicationRouter'

import './styles/style.css'

const router = createApplicationRouter()
const root = document.getElementById('root')!
const application = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

await router.load()

if (root.firstElementChild) {
  // The page was rendered on the server (src/entry-server.tsx). Mark the
  // router as server-rendered so it renders the same tree as the server did.
  router.ssr = { manifest: undefined }
  hydrateRoot(root, application)
} else {
  createRoot(root).render(application)
}
