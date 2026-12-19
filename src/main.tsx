import { QueryClientProvider } from '@tanstack/react-query'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import queryClient from './api/queryClient'
import ToastProvider from './components/toast/ToastProvider'
import applySoundSettings from './methods/sound/applySoundSettings'
import loadSoundSettings from './methods/sound/loadSoundSettings'
import { routeTree } from './routeTree.gen'

import './styles/style.css'

const router = createRouter({ routeTree, defaultPreload: 'intent' })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

applySoundSettings(loadSoundSettings())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </QueryClientProvider>
  </StrictMode>
)
