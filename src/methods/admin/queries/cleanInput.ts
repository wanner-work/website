// Drops undefined values and empty arrays from a query input so equal
// requests hash to the same key. Dates stay Dates: the oRPC serializer keys
// them with their type.
export default function cleanInput<T extends object>(input: T): T {
  const clean = (value: unknown): unknown => {
    if (value instanceof Date) {
      return value
    }

    if (Array.isArray(value)) {
      const items = value.map(clean).filter((item) => item !== undefined)

      return items.length > 0 ? items : undefined
    }

    if (value && typeof value === 'object') {
      const entries = Object.entries(value)
        .map(([key, item]) => [key, clean(item)] as const)
        .filter(([, item]) => item !== undefined)

      return Object.fromEntries(entries)
    }

    return value
  }

  return clean(input) as T
}
