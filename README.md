![wanner.work: Sharp edges, solid core.](docs/readme.png)

# wanner.work

The portfolio of Jonas Wanner at [wanner.work](https://wanner.work) and the
admin apps behind it, in one app.

- **Website (`/`):** the logo drawn as a construction figure, the projects
  Hub, Rotion, Notion for React, Rules and FEG Gossau, each with its own page.
  Every page is prerendered to HTML with its own meta tags, then hydrated.
- **Admin (`/admin`):** an overview of the apps. For now there is one,
  **Worktime**, and there is no sign-in yet.
- **Worktime (`/admin/worktime`):** time tracking (German UI). Clients →
  projects → entries, a timer, manual entries with overlap warnings, rounding,
  split at midnight, reports with a branded PDF, and all of it as an MCP
  server for agents.

## Stack

- [vite-starter](https://github.com/wanner-work/vite-starter): Vite 8,
  React 19 (TanStack Redact), TanStack Router, Tailwind v4, oxlint, oxfmt
- [Nitro](https://nitro.build) v3 as a Vite plugin: API, SSR service for the
  website pages and prerendering
- [oRPC](https://orpc.dev) v2 (beta): RPC on `/rpc`, typed client with
  TanStack Query, the same procedures as MCP tools on `/mcp`
- Postgres 17 in Docker, [Drizzle ORM](https://orm.drizzle.team)
- PDF reports with [@react-pdf/renderer](https://react-pdf.org), sounds with
  [ruido](https://ruido.ana.sh)

## Development

```sh
pnpm install
pnpm db:up        # Postgres on 127.0.0.1:54310 (only needed for /admin)
pnpm dev          # http://localhost:4310
```

Migrations run when the server starts. After schema changes in
`server/database/schema/`: `pnpm db:generate`.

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
screenshots in `public/projects/<slug>/`. Apps of the admin live in
`src/constants/APPS.ts`. See [AGENTS.md](AGENTS.md) for the structure and
conventions.

## MCP

Endpoint: `http://localhost:4310/mcp` (localhost only).

OpenCode (`opencode.json`):

```json
{
  "mcp": {
    "servers": {
      "worktime": { "type": "remote", "url": "http://localhost:4310/mcp" }
    }
  }
}
```

Claude Code:

```sh
claude mcp add --transport http worktime http://localhost:4310/mcp
```

Tools are named after the router path, e.g. `timer_start`, `entries_create`,
`reports_summary`, `reports_pdf`.

## License

[MIT](LICENSE). The wanner.work logo and the project screenshots are not
covered by the license.
