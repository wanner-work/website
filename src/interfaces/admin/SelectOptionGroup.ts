import type SelectOption from './SelectOption'

// Options of one group, e.g. the projects of a client.
export default interface SelectOptionGroup {
  label: string
  items: readonly SelectOption[]
}
