import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules(
  {
    // The route tree is generated and maintained by TanStack Router.
    ignorePatterns: ['src/routeTree.gen.ts', '.output/**', '.screens/**'],
    settings: {
      shadcn: {
        componentImports: ['^@/components/']
      }
    },
    overrides: [
      {
        // The PDFs are rendered with react-pdf, which has no CSS or
        // Tailwind: `style` objects are its only way to style elements.
        files: [
          'server/components/invoices/pdf/**',
          'server/components/pdf/**',
          'server/components/worktime/report/**'
        ],
        rules: { 'shadcn/no-inline-styles': 'off' }
      }
    ]
  },
  { shadcn: true }
)
