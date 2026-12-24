import { defineConfigWithRules } from '@wanner.work/oxfmt-rules'

export default defineConfigWithRules({
  // Keep generated output untouched: the router's route tree, drizzle-kit's
  // migrations and the build.
  ignorePatterns: [
    'src/routeTree.gen.ts',
    'server/database/migrations/**',
    '.output/**'
  ]
})
