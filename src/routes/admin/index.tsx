import { createFileRoute } from '@tanstack/react-router'
import AppsPage from '@/components/admin/AppsPage'

export const Route = createFileRoute('/admin/')({ component: AppsPage })
