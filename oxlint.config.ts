import { defineConfigWithRules } from '@wanner.work/oxlint-rules'

export default defineConfigWithRules(
  {
    ignorePatterns: ['dist', '.ssr', 'src/routeTree.gen.ts'],
    settings: {
      shadcn: {
        componentImports: ['^@/components/']
      }
    }
  },
  { shadcn: true }
)
