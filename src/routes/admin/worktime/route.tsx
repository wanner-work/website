import { createFileRoute } from '@tanstack/react-router'
import Shell from '@/components/worktime/layout/Shell'

export const Route = createFileRoute('/admin/worktime')({ component: Shell })
