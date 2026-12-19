import { setEnabled, setTheme, setVolume } from '@anaarsonist/ruido'
import { glass, synth, wood } from '@anaarsonist/ruido/themes'
import type SoundSettings from '@/interfaces/worktime/SoundSettings'

const themes = { glass, wood, synth }

// Hands the stored sound preferences to ruido.
export default function applySoundSettings(settings: SoundSettings) {
  setEnabled(settings.enabled)
  setVolume(settings.volume)
  setTheme(themes[settings.theme] ?? glass)
}
