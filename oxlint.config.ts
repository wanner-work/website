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
        // The PDF report is rendered with react-pdf, which has no CSS or
        // Tailwind: `style` objects are its only way to style elements.
        files: ['server/components/worktime/report/**'],
        rules: { 'shadcn/no-inline-styles': 'off' }
      }
    ]
  },
  { shadcn: true }
)
