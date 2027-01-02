// Groups of four from the left: an IBAN or a creditor reference.
export default function formatGroups(text: string) {
  return text.replaceAll(/(.{4})(?=.)/g, '$1 ')
}
