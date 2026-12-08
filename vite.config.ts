import { existsSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { redact } from '@tanstack/redact/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Lets `vite preview` serve the prerendered dist/<route>/index.html files for
// clean URLs (/projects/rotion), like Vercel does.
function cleanUrls(): Plugin {
  return {
    name: 'wanner:clean-urls',
    configurePreviewServer(server) {
      const outDir = resolve(server.config.root, server.config.build.outDir)

      server.middlewares.use((request, _response, next) => {
        const [pathname, query] = (request.url ?? '/').split('?')

        if (pathname !== '/' && !extname(pathname)) {
          const page = join(pathname.replace(/\/+$/, ''), 'index.html')

          if (existsSync(join(outDir, page))) {
            request.url = query ? `${page}?${query}` : page
          }
        }

        next()
      })
    }
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    tanstackRouter({
      target: 'react',
      routesDirectory: './src/routes',
      generatedRouteTree: './src/routeTree.gen.ts',
      autoCodeSplitting: true
    }),
    tailwindcss(),
    react({ compiler: true }),
    redact(),
    cleanUrls()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  // The prerender bundle (src/server.tsx) bundles every dependency, so the
  // router also renders through the redact runtime.
  ssr: {
    noExternal: true
  },
  build: isSsrBuild
    ? { outDir: '.ssr', copyPublicDir: false, emptyOutDir: true }
    : { target: 'es2022' }
}))
