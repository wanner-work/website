// The ISO 7064 remainder behind IBAN and creditor reference check digits.
// Letters count as 10 to 35.
export default function getMod97(text: string) {
  return text.split('').reduce((rest, character) => {
    const value = Number.parseInt(character, 36)

    return (rest * (value > 9 ? 100 : 10) + value) % 97
  }, 0)
}
