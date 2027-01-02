export default function normalizeIban(text: string) {
  return text.replaceAll(/\s/g, '').toUpperCase()
}
