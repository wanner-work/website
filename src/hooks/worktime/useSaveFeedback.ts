import { useQueryClient } from '@tanstack/react-query'
import formatDate from '@/methods/worktime/format/formatDate'
import type Saved from '@/types/worktime/Saved'
import useToast from '../admin/useToast'

// Refreshes all data after a write and reports the result: split entries,
// time lost to rounding and overlaps with other entries.
export default function useSaveFeedback() {
  const { notify } = useToast()
  const queryClient = useQueryClient()

  return async (saved: Saved | null, title: string) => {
    await queryClient.invalidateQueries()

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
        title: `${title} – überschneidet sich`,
        description: saved.overlaps
          .map(
            (entry) =>
              `${entry.project.name} ${formatDate(entry.startedAt, 'd.M. HH:mm')}–${entry.endedAt ? formatDate(entry.endedAt, 'HH:mm') : 'läuft'}`
          )
          .join(', ')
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
