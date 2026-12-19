import { createRouter, type RouterHistory } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'

interface Options {
  history?: RouterHistory
  origin?: string
}

export default function createApplicationRouter(options: Options = {}) {
  return createRouter({
    routeTree,
    history: options.history,
    origin: options.origin,
    scrollRestoration: true,
    defaultPreload: 'intent'
  })
}
