![wanner.work: Sharp edges, solid core.](docs/readme.png)

# wanner.work

The portfolio of Jonas Wanner at [wanner.work](https://wanner.work) and the
admin apps behind it, in one app.

- **Website (`/`):** the logo drawn as a construction figure, the projects
  Hub, Rotion, Notion for React, Rules and FEG Gossau, each with its own page.
  Every page is prerendered to HTML with its own meta tags, then hydrated.
- **Admin (`/admin`):** an overview of the apps, behind a sign-in with
  username or e-mail and password, or a passkey. Every app is a mini app with
  a live card there. `/admin/account` is your own account: profile, password,
  passkeys and API keys.
- **Worktime (`/admin/worktime`):** time tracking (German UI). Clients →
  projects → entries, a timer, manual entries with overlap warnings, rounding,
  split at midnight, reports with a branded PDF, and all of it as an MCP
  server for agents.
- **Clients (`/admin/clients`):** clients with their address and projects
  (German UI), the one place for both Worktime and Invoices.
- **Invoices (`/admin/invoices`):** invoices and repayments of expenses
  (German UI): numbered invoices to the clients, a PDF with the payment part of a
  Swiss QR-bill, and the same as MCP tools. Enter sender and IBAN in its
  settings first.
- **Users (`/admin/users`):** the accounts. Create people, change their
  details, set a new password, remove them. For now everyone opens every app.

## Stack

- [vite-starter](https://github.com/wanner-work/vite-starter): Vite 8,
  React 19 (TanStack Redact), TanStack Router, Tailwind v4, oxlint, oxfmt
- [Nitro](https://nitro.build) v3 as a Vite plugin: API, SSR service for the
  website pages and prerendering
- [oRPC](https://orpc.dev) v2 (beta): RPC on `/rpc`, typed client with
  TanStack Query, the same procedures as MCP tools on `/mcp`
- Postgres 17 in Docker (online: [Neon](https://neon.com)),
  [Drizzle ORM](https://orm.drizzle.team)
- [Better Auth](https://better-auth.com): username, passkeys, API keys
- PDF reports and invoices with [@react-pdf/renderer](https://react-pdf.org), sounds with
  [ruido](https://ruido.ana.sh)

## Development

```sh
pnpm install
pnpm db:up        # Postgres on 127.0.0.1:54310 (only needed for /admin)
pnpm dev          # http://localhost:4310
```

Copy `.env.example` to `.env` and set `BETTER_AUTH_SECRET`
(`openssl rand -base64 32`). Online, `BETTER_AUTH_URL` is the public URL:
passkeys are bound to its host name.

On the first start `/admin/login` creates the first account; after that
there is no sign-up: signed-in users add others in the Users app.

Every time entry belongs to a user. Everyone sees and edits all entries;
the timer, new entries and overlap warnings are per user. Clients, projects
and settings are shared.

Every app keeps its tables in its own Postgres schema (`worktime.*`, `clients.*`); the
shared accounts of Better Auth are in `public`. Migrations run when the server
starts. After schema changes in `server/database/schema/`:
`pnpm db:generate`.

## Deployment

Vercel, with Postgres from Neon (Vercel integration, `eu-central-1`). The
integration sets `DATABASE_URL` (pooled, used by the app) and
`DATABASE_URL_UNPOOLED` (direct, used by `drizzle-kit`). The build migrates
(`buildCommand` in `vercel.json`); on Vercel the server skips the migration on
start. The functions run in `fra1` (`nitro.config.ts`). Set
`BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` in the project settings.

| Script           | Purpose                                                 |
| ---------------- | ------------------------------------------------------- |
| `pnpm dev`       | Dev server (website, admin, API, MCP) on port 4310      |
| `pnpm build`     | Production build with prerendered pages into `.output/` |
| `pnpm start`     | Run the build (`node .output/server/index.mjs`)         |
| `pnpm images`    | Social images, icons and `docs/readme.png` (playwright) |
| `pnpm screens`   | Review screenshots and hydration check (after a build)  |
| `pnpm db:up`     | Start the database container                            |
| `pnpm db:down`   | Stop the database container (data stays)                |
| `pnpm db:studio` | Drizzle Studio                                          |
| `pnpm typecheck` | TypeScript                                              |
| `pnpm lint`      | oxlint                                                  |
| `pnpm format`    | oxfmt                                                   |

Projects of the website live in `src/constants/PROJECTS.ts`, their
screenshots in `public/projects/<slug>/`. Apps of the admin are mini apps,
each with an entry file in `src/constants/apps/` and registered in
`src/constants/APPS.ts`. See [AGENTS.md](AGENTS.md) for the mini app
pattern, the structure and the conventions.

## MCP

Endpoint: `<BETTER_AUTH_URL>/mcp`, e.g. `http://localhost:4310/mcp`. Every
request needs an API key (create one under `/admin/account`), sent as
`x-api-key` or `Authorization: Bearer`.

OpenCode (`opencode.json`):

```json
{
  "mcp": {
    "servers": {
      "wanner-work": {
        "type": "remote",
        "url": "http://localhost:4310/mcp",
        "oauth": false,
        "headers": { "x-api-key": "{env:WANNER_WORK_API_KEY}" }
      }
    }
  }
}
```

Claude Code:

```sh
claude mcp add --transport http wanner-work http://localhost:4310/mcp \
  --header "x-api-key: $WANNER_WORK_API_KEY"
```

One server for all apps. Tools are named after the router path, prefixed with
the app id: `worktime_timer_start`, `worktime_entries_create`,
`worktime_reports_summary`, `worktime_reports_pdf`, plus the shared
`users_list`.

## License

[MIT](LICENSE). The wanner.work logo and the project screenshots are not
covered by the license.
