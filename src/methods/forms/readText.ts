// A text field of a submitted form; empty when missing. Not trimmed, so
// passwords stay exactly as typed.
export default function readText(form: FormData, name: string) {
  const value = form.get(name)

  return typeof value === 'string' ? value : ''
}
