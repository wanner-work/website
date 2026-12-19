import Dialog from '@/components/worktime/ui/Dialog'
import type EntryItem from '@/types/worktime/EntryItem'
import EntryForm from './EntryForm'

interface Props {
  open: boolean
  onClose: () => void
  entry?: EntryItem
}

export default function EntryDialog({ open, onClose, entry }: Props) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={entry ? 'Eintrag bearbeiten' : 'Zeit nachtragen'}
      description={
        entry
          ? undefined
          : 'Ein abgeschlossener Zeitblock. Endet er vor dem Start, zählt er bis zum Folgetag.'
      }
    >
      <EntryForm entry={entry} onDone={onClose} />
    </Dialog>
  )
}
