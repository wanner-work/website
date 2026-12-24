// Joins class names, skipping falsy ones.
export default function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
