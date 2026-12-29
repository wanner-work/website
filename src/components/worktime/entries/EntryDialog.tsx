import { useState } from 'react'
import Dialog from '@/components/admin/ui/dialog/Dialog'
import DialogContent from '@/components/admin/ui/dialog/DialogContent'
import type EntryItem from '@/types/worktime/EntryItem'
import EntryForm from './EntryForm'

interface Props {
  open: boolean
  onClose: () => void
  entry?: EntryItem
}

// Keeps the last entry while closing, so the exit animation still has its
// content and title. Each opening mounts a fresh form.
export default function EntryDialog({ open, onClose, entry }: Props) {
  const [shown, setShown] = useState(entry)
  const [busy, setBusy] = useState(false)
  const [wasOpen, setWasOpen] = useState(false)
  const [session, setSession] = useState(0)

  if (open && shown !== entry) {
    setShown(entry)
  }

  if (open !== wasOpen) {
    setWasOpen(open)

    if (open) {
      setSession(session + 1)
      setBusy(false)
    }
  }

  const current = open ? entry : shown

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          onClose()
        }
      }}
      dismissible={!busy}
    >
      <DialogContent>
        <EntryForm
          key={`${current?.id ?? 'new'}-${session}`}
          entry={current}
          onDone={onClose}
          onBusyChange={setBusy}
        />
      </DialogContent>
    </Dialog>
  )
}
