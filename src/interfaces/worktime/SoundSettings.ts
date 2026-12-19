import type SoundTheme from '@/types/worktime/SoundTheme'

export default interface SoundSettings {
  enabled: boolean
  volume: number
  theme: SoundTheme
}
