import { defineConfig } from 'nitro'

export default defineConfig({
  serverDir: './server',
  // Renders the website pages; index.html calls it as `fetchService('ssr')`.
  services: { ssr: { entry: './src/entry-server.tsx' } },
  // pdfkit (inside react-pdf) loads its font data from its own package
  // directory, so react-pdf stays an external, traced package.
  traceDeps: ['@react-pdf/renderer*'],
  // On Vercel the functions run in Frankfurt, next to the Neon database
  // (eu-central-1).
  vercel: { functions: { regions: ['fra1'] } },
  // The public website is static: the home page and every page it links to
  // are rendered at build time. /admin stays a client app.
  prerender: {
    routes: ['/', '/sitemap.xml'],
    crawlLinks: true,
    ignore: ['/admin', '/api', '/rpc', '/mcp'],
    failOnError: true
  }
})
