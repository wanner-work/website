import type SoundTheme from '@/types/admin/SoundTheme'

export default interface SoundSettings {
  enabled: boolean
  volume: number
  theme: SoundTheme
}
