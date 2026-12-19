import { play, unlock } from '@anaarsonist/ruido'
import { useState } from 'react'
import SOUND from '@/constants/worktime/SOUND'
import type SoundSettings from '@/interfaces/worktime/SoundSettings'
import applySoundSettings from '@/methods/worktime/sound/applySoundSettings'
import loadSoundSettings from '@/methods/worktime/sound/loadSoundSettings'

// Sound preferences of this browser, stored in localStorage.
export default function useSoundSettings() {
  const [settings, setSettings] = useState(loadSoundSettings)

  const update = (patch: Partial<SoundSettings>) => {
    const next = { ...settings, ...patch }

    window.localStorage.setItem(SOUND.storageKey, JSON.stringify(next))
    applySoundSettings(next)
    setSettings(next)

    if (next.enabled) {
      void unlock()
      play('toggle')
    }
  }

  return { settings, update }
}
