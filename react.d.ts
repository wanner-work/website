import 'react'

// Allows custom properties in `style`, e.g. `style={{ '--share': '40%' }}`,
// consumed by utilities like `w-share` (src/styles/style.css).
declare module 'react' {
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined
  }

  // The custom elements of number-flow (src/components/admin/figure/).
  // Their values are set through refs, never as attributes.
  namespace JSX {
    interface IntrinsicElements {
      'number-flow': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>
      'number-flow-group': DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      >
    }
  }
}
