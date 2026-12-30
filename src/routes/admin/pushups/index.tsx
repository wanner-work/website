import { createFileRoute } from '@tanstack/react-router'
import PushupsPage from '@/components/pushups/PushupsPage'
import prefetchPushups from '@/methods/pushups/queries/prefetchPushups'

export const Route = createFileRoute('/admin/pushups/')({
  loader: () => prefetchPushups(),
  component: PushupsPage
})
