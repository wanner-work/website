import useToast from './useToast'

// Shows a plain message for a failed request. The raw server message stays
// in the console only.
export default function useErrorToast() {
  const { notify } = useToast()

  return (error: Error) => {
    console.error(error)
    notify({
      tone: 'error',
      title: 'Das hat nicht geklappt',
      description: 'Bitte versuche es noch einmal.'
    })
  }
}
