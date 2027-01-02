import { useState } from 'react'
import SavedMark from '@/components/admin/settings/SavedMark'
import SettingsRow from '@/components/admin/settings/SettingsRow'
import Input from '@/components/admin/ui/Input'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import useSavedFeedback from '@/hooks/admin/useSavedFeedback'

interface Props {
  label: string
  value: string
  // Saves the value; a rejected promise means it was not stored.
  onSave: (value: string) => Promise<unknown>
  // The message below the field when the text cannot be saved.
  validate?: (value: string) => string | undefined
  info?: string
  type?: string
  maxLength?: number
}

// A setting that saves when it loses focus and shows it beside its label.
export default function SettingField({
  label,
  value,
  onSave,
  validate,
  info,
  type,
  maxLength
}: Props) {
  const { saved, mark } = useSavedFeedback()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string>()

  const save = async (next: string) => {
    const problem = validate?.(next)

    setError(problem)

    if (problem || next === value) {
      return
    }

    setPending(true)

    try {
      await onSave(next)
      mark()
    } catch {
      // The mutation has shown a toast.
    }

    setPending(false)
  }

  return (
    <SettingsRow
      label={label}
      info={
        <>
          {info && <InfoTip label={label}>{info}</InfoTip>}
          <SavedMark
            state={pending ? 'pending' : saved ? 'saved' : undefined}
          />
        </>
      }
    >
      <div className="w-full sm:w-72">
        <Input
          type={type}
          aria-label={label}
          aria-invalid={Boolean(error)}
          maxLength={maxLength}
          defaultValue={value}
          onBlur={(event) => void save(event.target.value.trim())}
        />
        {error && (
          <p role="alert" className="mt-1.5 text-xs text-danger">
            {error}
          </p>
        )}
      </div>
    </SettingsRow>
  )
}
