const SOUND = {
  // Kept from when the sounds lived in Worktime, so stored preferences
  // survive the move to the admin settings.
  storageKey: 'worktime:sound',
  defaults: { enabled: true, volume: 0.6, theme: 'glass' },
  themes: { glass: 'Glass', wood: 'Wood', synth: 'Synth' }
}

export default SOUND
