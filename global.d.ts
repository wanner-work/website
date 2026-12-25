declare module '*.css'

// Nitro inlines a file imported with the `bytes:` prefix into the server
// bundle as its bytes.
declare module 'bytes:*' {
  const bytes: Uint8Array
  export default bytes
}
