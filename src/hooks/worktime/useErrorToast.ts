import useToast from './useToast'

// Shows the message of a failed request.
export default function useErrorToast() {
  const { notify } = useToast()

  return (error: Error) => {
    notify({
      tone: 'error',
      title: 'Das hat nicht geklappt',
      description: error.message
    })
  }
}
