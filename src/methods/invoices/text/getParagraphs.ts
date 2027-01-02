// Splits a free text into its paragraphs. Blank lines separate paragraphs,
// single line breaks stay inside one.
export default function getParagraphs(text: string) {
  return text
    .replaceAll('\r\n', '\n')
    .split(/\n[ \t]*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph !== '')
}
