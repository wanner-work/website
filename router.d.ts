import type createApplicationRouter from '@/methods/routing/createApplicationRouter'

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createApplicationRouter>
  }
}
