import formatDate from '@/methods/worktime/format/formatDate'
import type Saved from '@/types/worktime/Saved'
import useToast from '../admin/useToast'

// Reports the result of a write that stores time: split entries, time lost
// to rounding and overlaps with other entries.
export default function useSaveFeedback() {
  const { notify } = useToast()

  return (saved: Saved | null, title: string) => {
    if (!saved) {
      return
    }

    if (saved.discarded) {
      notify({
        tone: 'info',
        title: 'Nicht gespeichert',
        description: 'Nach dem Runden blieb keine Zeit übrig.'
      })

      return
    }

    if (saved.overlaps.length > 0) {
      notify({
        tone: 'warning',
        title: `${title}: überschneidet sich`,
        description: saved.overlaps
          .map((entry) => {
            const start = formatDate(entry.startedAt, 'd.M. HH:mm')
            const end = entry.endedAt
              ? formatDate(entry.endedAt, 'HH:mm')
              : 'läuft'

            return `${entry.project.name}, ${start} bis ${end}`
          })
          .join('; ')
      })

      return
    }

    notify({
      tone: 'success',
      title,
      description:
        saved.entries.length > 1
          ? `An Mitternacht in ${saved.entries.length} Einträge geteilt.`
          : undefined
    })
  }
}
