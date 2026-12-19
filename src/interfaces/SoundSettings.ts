import type SoundTheme from '@/types/SoundTheme'

export default interface SoundSettings {
  enabled: boolean
  volume: number
  theme: SoundTheme
}
