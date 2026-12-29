import useAdminNow from '@/hooks/admin/useNow'

// The current time, refreshed every `interval` milliseconds while `active`.
export default function useNow(active = true, interval = 1000) {
  return useAdminNow(active, interval)
}
