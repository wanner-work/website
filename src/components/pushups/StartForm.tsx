import Button from '@/components/admin/ui/Button'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import PUSHUPS from '@/constants/pushups/PUSHUPS'
import usePushupMutations from '@/hooks/pushups/usePushupMutations'
import readText from '@/methods/forms/readText'

// Starts a challenge with today as day 1 and the chosen count for it.
export default function StartForm() {
  const { start } = usePushupMutations()

  return (
    <form
      className="flex flex-col gap-2 sm:flex-row sm:items-end"
      onSubmit={(event) => {
        event.preventDefault()

        const value = Number.parseInt(
          readText(new FormData(event.currentTarget), 'start'),
          10
        )

        start.mutate({ startCount: value > 0 ? value : PUSHUPS.defaultStart })
      }}
    >
      <Field
        label="Push-ups am ersten Tag"
        htmlFor="pushups-start"
        info={
          <InfoTip label="Push-ups am ersten Tag">
            Jeder weitere Tag verlangt eine mehr als der Vortag.
          </InfoTip>
        }
      >
        <Input
          id="pushups-start"
          name="start"
          type="number"
          inputMode="numeric"
          required
          min={1}
          max={PUSHUPS.maxStart}
          defaultValue={PUSHUPS.defaultStart}
          size="lg"
          className="sm:w-48"
        />
      </Field>
      <Button
        type="submit"
        variant="primary"
        size="lg"
        pending={start.isPending}
      >
        Challenge starten
      </Button>
    </form>
  )
}
