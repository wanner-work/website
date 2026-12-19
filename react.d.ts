import 'react'

// Allows custom properties in `style`, e.g. `style={{ '--share': '40%' }}`,
// consumed by utilities like `w-share` (src/styles/style.css).
declare module 'react' {
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined
  }
}
