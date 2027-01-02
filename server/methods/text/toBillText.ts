// Typographic quotes and dashes (phones insert them on their own) are not
// allowed in a QR-bill; their plain forms are.
export default function toBillText(text: string) {
  return text
    .normalize('NFC')
    .replaceAll(/[\u2018\u2019\u201A]/g, "'")
    .replaceAll(/[\u201C\u201D\u201E]/g, '"')
    .replaceAll(/[\u2010-\u2014]/g, '-')
}
