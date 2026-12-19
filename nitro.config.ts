import { defineConfig } from 'nitro'

export default defineConfig({
  serverDir: './server',
  // pdfkit (inside react-pdf) loads its font data from its own package
  // directory, so react-pdf stays an external, traced package.
  traceDeps: ['@react-pdf/renderer*']
})
