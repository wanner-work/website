import queryClient from '@/api/queryClient'
import settingsQuery from './settingsQuery'

// Warms the settings page queries on hover or before navigation.
export default function prefetchSettingsPage() {
  if (typeof window === 'undefined') {
    return
  }

  void queryClient.prefetchQuery(settingsQuery({ background: true }))
}
