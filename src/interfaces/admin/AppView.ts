import type { ComponentType } from 'react'

export default interface AppView {
  preview: ComponentType
  indicator?: ComponentType
}
