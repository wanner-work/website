import tailwindcss from '@tailwindcss/vite'
import { redact } from '@tanstack/redact/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: { port: 4310, strictPort: true },
  preview: { port: 4310, strictPort: true },
  // The `ssr` service (src/entry-server.tsx) bundles every dependency, so the
  // router also renders through the redact runtime.
  environments: {
    ssr: { resolve: { noExternal: true } }
  },
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    tailwindcss(),
    react({ compiler: true }),
    redact(),
    nitro()
  ]
})
