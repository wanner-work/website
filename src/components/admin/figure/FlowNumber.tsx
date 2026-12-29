import NumberFlowElement, { type Format } from 'number-flow'
import { useLayoutEffect, useRef } from 'react'

interface Props {
  value: number
  format?: Format
  locales?: string
  // 1 rolls the digits up, -1 down, 0 (default) the shorter way.
  trend?: number
}

// The vanilla number-flow element, driven through a ref. The React wrapper
// of number-flow relies on React setting `data` as a property; the redact
// runtime of this app writes it as an attribute, so the digits never
// changed. Here every value goes through `update()`, which also tells a
// surrounding <number-flow-group> (FlowGroup) to move its numbers together.
export default function FlowNumber({
  value,
  format,
  locales = 'de-CH',
  trend = 0
}: Props) {
  const ref = useRef<NumberFlowElement>(null)
  const formatKey = JSON.stringify(format ?? {})

  useLayoutEffect(() => {
    const element = ref.current

    if (!element) {
      return
    }

    element.locales = locales
    // Parsed from the key, so an equal format in a new object is no change.
    element.format = JSON.parse(formatKey) as Format
    element.trend = trend
    element.update(value)
  }, [value, locales, formatKey, trend])

  return <number-flow ref={ref} aria-hidden="true" />
}
