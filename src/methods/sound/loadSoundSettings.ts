import SOUND from '@/constants/SOUND'
import type SoundSettings from '@/interfaces/SoundSettings'

export default function loadSoundSettings(): SoundSettings {
  try {
    const stored = JSON.parse(
      window.localStorage.getItem(SOUND.storageKey) ?? '{}'
    ) as Partial<SoundSettings>

    return { ...(SOUND.defaults as SoundSettings), ...stored }
  } catch {
    return SOUND.defaults as SoundSettings
  }
}
