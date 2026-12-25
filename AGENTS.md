# AGENTS.md

## Codestyle

Read and follow CODESTYLE.md before writing or changing code.

## Commits

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):
one line, `type(scope)?: description` in lowercase English imperative, e.g.
`feat: add a hero intro`, `fix(hero): hide the cursor sooner`,
`docs: update the readme`. Use `!` after the type for breaking changes.

## Project

wanner.work in one app: the public website of Jonas Wanner at `/` and the
admin apps at `/admin`. React 19 (TanStack Redact runtime), TanStack Router
with file-based routes in `src/routes/`, Tailwind v4, Nitro as a Vite plugin.

- `/` and `/projects/$slug` are the website (English). Their routes live
  under the pathless layout `src/routes/_site/` (frame: `Application`).
- `/admin` is the app overview (English), `/admin/account` your own account
  (English), `/admin/worktime/*` the time tracking (German, de-CH, Swiss
  spelling without "ß"), `/admin/users` the accounts (English). The admin renders on
  the client only and needs a session (see Authentication). Every app follows
  the mini app pattern (see Apps).
- One look for everything: the calm palette of the website, derived from the
  logo (beige, paper, warm charcoal, ink). Theme tokens in
  `src/styles/style.css`: `background`, `foreground`, `muted`, `faint`,
  `line`, `surface`, plus `bar`, `danger` and `warning` for Worktime. No
  accent or saturated colours, square corners, hairlines instead of shadows.
  The only per-item colours are the muted project colours of Worktime
  (`src/constants/worktime/PALETTE.ts`, mirrored as `--color-project-*` and
  in `PALETTE_CLASSES.ts`).
- Form fields (`input`, `select`, `textarea`) have at least 16px text on
  touch screens, or Safari on iOS zooms in on focus. A rule in `style.css`
  (`pointer: coarse`, outside the layers) sets `1rem` for every field, over
  the size utilities. Keep it; a field that needs larger text must widen
  that rule, or it is set to `1rem` on touch screens too.
- App code lives in `<id>/` domain folders of every kind, on the client and
  the server (`src/components/worktime/`, `server/procedures/worktime/`, ...).
  Website code uses the other domain folders (`hero`, `home`, `projects`,
  `brand`, `meta`, ...); code shared by the admin uses `admin` and `auth`.

## Rendering

- `index.html` is the Nitro renderer template. Its `<script server>` block
  calls the `ssr` service (`src/entry-server.tsx`, registered in
  `nitro.config.ts`) for every page request and puts `head` and `html` into
  the page; the response status comes from the service too (404 for unknown
  paths).
- The service renders website pages with the router and
  `getPageMeta`/`renderHead`. For `/admin` it returns an empty root with a
  `noindex` head; `src/main.tsx` hydrates when the root has markup and renders
  from scratch otherwise.
- `pnpm build` prerenders `/`, `/sitemap.xml` and every page linked from them
  (`prerender` in `nitro.config.ts`). Every new website route must be listed
  in `src/methods/meta/getStaticPaths.ts` (sitemap) and get meta in
  `getPageMeta.ts`.
- Hydration must keep the server DOM: no render output that differs between
  server and client on website pages (no `useId`, `Date`, `window` or inline
  `style` during render). SVG presentation attributes with camelCase names
  (`vectorEffect`, `textAnchor`, `stopColor`, ...) are not mapped by the
  server renderer and break hydration: use the utilities in `style.css`
  (`hairline`, `anchor-middle`, `baseline-central`, `crisp`, `stop-current`,
  `stop-clear`) instead. `pnpm screens` reports kept nodes per route.
- The `ssr` environment bundles every dependency (`noExternal` in
  `vite.config.ts`) so the router renders through the redact runtime.

## Website

- Projects live in `src/constants/PROJECTS.ts`; every project frame uses
  `bg-surface` with hairlines. `src/constants/BRAND.ts` holds the two logo
  colours for the social images. Screenshots: `public/projects/<slug>/*.webp`,
  brand files: `public/brand/`.
- The home hero is a construction drawing of the logo
  (`src/components/hero/`). Geometry comes from `src/constants/LOGO.ts`
  (paths, corner points, reach of the lines, touch tour) and
  `src/methods/brand/`. `HeroDrawing` is static SVG in logo units animated
  with CSS only; `HeroAnnotations` is empty markup in hero pixels that
  `src/hooks/brand/useConstruction.ts` fills after mount (pointer
  measurements, shape slide, touch tour).
- Hero intro: `HeroDrawing` renders the logo with `LOGO.intro` (the flag tip
  at 845, 265, the same corner as the social image) dragged out, on the
  server and the client. After the CSS fill has finished, `useConstruction`
  plays a cursor (in `HeroAnnotations`) that drags it home with the real
  drag guides; frames in `src/methods/brand/getCursorFrame.ts`, timing and
  curves in `src/constants/MOTION.ts` (keep curves in sync with `--ease-*`).
  The step is on the section as `data-intro` while it runs. It always plays
  to the end: corners can't be grabbed, nudged or focused meanwhile; reduced
  motion starts original; the touch tour starts after it.
- Tidy-up: when the logo is left deformed and no corner moved for
  `MOTION.tidy.delay` (counted from the release), the same cursor drags the
  moved corners home one by one (order and pace in
  `src/methods/brand/getTidyMoves.ts`), with `data-tidy` on the section.
  The corner it is busy with gets `data-busy` and `aria-disabled` and can't
  be grabbed, nudged or double clicked; all others stay the visitor's. Moving
  one of them doesn't stop the cursor: it finishes its move and lets go of
  its corner, and only then waits there while a corner is held (or until
  `MOTION.tidy.wake` after the last arrow key, or the tween of a double click
  is over). It goes on right away after that, and at the end of every move
  tidies whatever is out of place by then, the moved corners too. While the
  visitor drags or nudges, the guides and readout are theirs; the cursor's
  come back after. The reset button is hidden meanwhile. Hovering is ignored
  and the hover guides wait until it is over. It never runs with reduced
  motion, during the intro or a drag; it pauses while the hero is out of
  sight. The touch tour pauses meanwhile.
- `pnpm images` renders `public/og.png`, `public/og/<slug>.png` and the icons
  from `social/*.html` with playwright. Run it after changing projects or the
  logo, and commit the output.
- `pnpm screens` writes review screenshots to `.screens/` (needs a build; it
  starts `.output/server/index.mjs`), including the hero mid draw-in, under
  the cursor, in dark mode and on a phone, and checks hydration.

## Apps

The admin is a home for mini apps: small, self-contained tools that share the
sign-in, the frame, the look, the database and the API. The apps are
Worktime (time tracking) and Users (the accounts).
Every app follows the same pattern, so a new one is added the same way and
the overview, header, API and MCP pick it up from its entry.

- **Id:** a stable, lowercase id (`worktime`). It names everything below:
  the route `/admin/<id>`, the `<id>/` domain folders, the router namespace,
  the MCP prefix and the Postgres schema. Never change it once deployed.
- **Entry file:** `src/constants/apps/<ID>.ts`, typed with `AdminApp`
  (`src/interfaces/admin/AdminApp.ts`): `id`, `name`, `to`, `summary`,
  `tags`, `language` (of the interface), `preview` and an optional
  `indicator`. Register it in `src/constants/APPS.ts`; the order there is the
  order on `/admin`. The overview, its counts and the breadcrumb in
  `AdminHeader` come from this registry, never list apps anywhere else.
- **Card:** `preview` is the live cover of the app's card on `/admin`
  (`AppCard`), a component in `src/components/<id>/<Name>Preview.tsx`. It
  shows the app's most relevant data at a glance (Worktime: hours this week,
  its projects and the running timer), fills the frame absolutely
  (`absolute inset-0`, `p-4 md:p-5`, `font-mono text-meta`), keeps the
  figure style of the website (`Fig. n` label top left, state top right) and
  has no links or buttons of its own: the whole card opens the app.
- **Indicator:** `indicator` renders in the admin header on every admin page
  while signed in, e.g. the running timer (`TimerChip`). Small, and nothing
  when there is nothing to show.
- **Routes:** `src/routes/admin/<id>/`, one thin file per page. An app with
  several pages has a `route.tsx` as its frame (its own shell inside
  `AdminLayout`, e.g. the tab bar of Worktime); a single page is just
  `index.tsx`. The page components live in `src/components/<id>/`.
- **Code:** everything app-specific lives in `<id>/` domain folders of every
  kind: `src/{components,hooks,methods,interfaces,types,constants}/<id>/` and
  `server/{procedures,methods,schemas,interfaces,types,constants,components}/<id>/`.
  Apps don't import from each other; shared code moves to `admin` or `auth`
  or a neutral folder (`forms`, `ui`, `text`) first. Shared building blocks of
  the admin: `src/components/admin/ui/` (Button, Input, Field, Select,
  Dialog, ...), the filter pattern of every page (`FilterBar`: period or
  view on top, `FilterSearch` and bare `Select`s as joined cells below,
  counts and reset on the right), `src/components/admin/settings/`
  (sections and rows),
  toasts (`src/components/admin/toast/`, `useToast`), the router output
  types (`src/types/admin/Outputs.ts`).
- **API:** `server/routers/<id>.ts` assembles the app's procedures; it is
  mounted under its id in `server/router.ts`, so the client calls
  `orpc.<id>.*`/`client.<id>.*` and agents get MCP tools named
  `<id>_<area>_<action>` (`worktime_timer_start`). Procedures follow the
  Server rules below. What an agent needs to know about the app goes into
  `server/constants/<id>/MCP.ts` (`instructions`), joined into the server
  instructions in `server/constants/MCP.ts`.
- **Database:** every app with tables of its own keeps them in its own
  Postgres schema named by its id (`server/database/schema/<id>/<id>.ts`:
  `pgSchema('<id>')`, tables with `<id>.table(...)` in the same folder),
  exported from `server/database/schema/index.ts` together with the schema
  object. `public` holds only the shared tables of Better Auth. App tables
  follow one pattern: plural snake_case names, `id` uuid primary key with
  `defaultRandom()` (or a single-row table with a check, like settings),
  `created_at` timestamptz, `archived_at` for soft deletion where records
  are referenced, timestamps always `withTimezone`, foreign keys with an
  explicit `onDelete` and an index on every foreign key (a composite index
  that starts with the column counts). Data of a person refers to
  `public.user` with `user_id` (`onDelete: 'restrict'`). Add indexes for
  the filters and orders the procedures use.
- **Language and look:** an app picks its interface language (`language` in
  the entry; Worktime is German, de-CH); the overview and the shared admin are
  English. Apps use the shared theme tokens and the components of the admin;
  no own colours beyond what the app needs for its items.
- **Shared:** `/admin/account` is only the signed-in person's own account:
  profile, password (with the current one), passkeys and API keys. It never
  manages other people and holds nothing app-specific. An API key opens the
  tools of every app, acting as its owner.
- **Access:** for now every user opens every app; the Users app shows this per
  app. Per-app access, when it comes, belongs to the Users app: a table in
  the `users` schema (user id × app id), managed on its page, and one check
  used everywhere (the overview, the app routes, the app's procedures and
  its MCP tools), never a comparison spread over the code.

## Users

- Entry `src/constants/apps/USERS.ts`, page `src/components/users/UsersPage.tsx`
  at `/admin/users`, router `server/routers/users.ts`. No tables of its own:
  it manages the Better Auth tables in `public`.
- Create (`users.create`: Better Auth sign-up on the server, which the sign-up
  hook lets pass), change name, username and e-mail (`users.update`, with the
  username rules of the plugin: stored lowercase, shown as entered), set a
  new password for someone else (`users.password`: hashed by Better Auth,
  ends their sessions) and remove (`users.remove`). Your own password is
  changed under Account, and you can't remove yourself.
- Only `users.list` is an MCP tool. `users.remove` refuses while an app keeps
  data of that person (Worktime entries); a new app with data of a person
  adds its check there. This is the one place that reads other apps' tables.

## Worktime

- Data model: clients → projects → entries. An entry without `endedAt` is the
  running timer; a partial unique index allows only one. All day boundaries
  are in `Europe/Zurich` (`src/constants/worktime/TIME.ts`).
- Every write that stores time goes through
  `server/methods/worktime/entries/storeInterval.ts`: it rounds the duration
  (settings), splits at midnight and returns overlapping entries.
- Tables in the Postgres schema `worktime`: `clients`, `projects`,
  `entries`, `settings` (one row, shared by all users).
- Entry: `src/constants/apps/WORKTIME.ts`, card cover `WorktimePreview`,
  header indicator `TimerChip`.
- Frame: `AdminLayout` (admin header with breadcrumb and the app indicators,
  query client, toasts) → `Shell` (tab bar, sounds, timer in the tab title).
- Sounds: ruido. `useBind()` in `Shell` plays the cue in `data-ruido` on
  buttons and inputs; outcomes (`success`, `warning`, `error`) are played by
  toasts. Preferences are per browser (`useSoundSettings`).
- `src/api/` holds the oRPC client (`client.ts`), the TanStack Query utils
  (`orpc.ts`) and the query client. It is the one folder outside the
  CODESTYLE kinds: module instances, not constants or methods.
- Response types come from the router: `src/types/worktime/Outputs.ts` and
  the item types next to it.

## Server

Nitro runs as a Vite plugin (`nitro.config.ts`, `serverDir: ./server`).

- `server/routes/rpc/[...path].ts` serves the oRPC router over RPC,
  `server/routes/mcp.ts` the same router as MCP tools (`@orpc/mcp`,
  Streamable HTTP, needs an API key), `server/routes/sitemap.xml.ts` the
  sitemap of the website.
- `server/router.ts` mounts the router of every app under its id
  (`server/routers/<id>.ts`); procedures live in
  `server/procedures/`, one per file. Every procedure has `openapi()` meta (method, summary,
  description) and zod input/output schemas: they become the MCP tool
  definitions, so describe them for a model. Mark destructive tools with
  `mcp.tool({ annotations: { destructiveHint: true } })`.
- Authentication: Better Auth in `server/handlers/auth.ts`, served on
  `/api/auth/*` (`server/routes/api/auth/[...all].ts`). Accounts with
  username and password plus passkeys. A database hook rejects a sign-up over
  HTTP once a user exists (`/api/setup` tells the login page); further
  accounts come from the `users.create` procedure (Users app), which calls
  Better Auth on the server. Of the `users` procedures only `users.list` is
  an MCP tool. `/rpc` needs a
  session cookie (`findSessionUser`), `/mcp` an API key (`findApiKeyUser`,
  header `x-api-key` or `Authorization: Bearer`). Both put the user into the
  procedure context (`server/interfaces/Context.ts`); procedures that need it
  use `os.$context<Context>()`.
- Entries belong to a user (`entries.user_id`). Everyone sees and edits all
  entries: new entries and updates take an optional `userId` (another person,
  checked with `server/methods/auth/requireUser.ts`), the entry form shows a
  «Person» field when there are several accounts. Timer procedures, and new
  entries and overlap checks without `userId`, act on `context.user`; the
  partial unique index allows one running timer per user. The client is
  `src/api/authClient.ts`; `src/routes/admin/route.tsx` redirects to
  `/admin/login` without a session and the RPC client does the same on a
  401. Auth tables are in `server/database/schema/` (user, session, account,
  verification, passkey, apikey, rate_limit, in `public`) and must match the
  Better Auth plugins and options (`rateLimit.storage: 'database'` keeps the
  rate limit in Postgres, shared by all function instances); regenerate a
  reference with `pnpm dlx auth generate` when adding plugins.
- oRPC is v2 (beta dist-tag). Pretrained oRPC knowledge is v1; check
  https://orpc.dev/llms.txt.
- Database: Drizzle with postgres-js, schema in `server/database/schema/`,
  migrations generated by `pnpm db:generate` into
  `server/database/migrations/` and applied on server start
  (`server/plugins/migrate.ts`). Never edit generated migrations. Renames
  and moves (drizzle-kit asks interactively) go into a custom migration
  (`pnpm drizzle-kit generate --custom`); its snapshot is a copy of the
  previous one, so regenerate it from the schema with `generateDrizzleJson`
  of `drizzle-kit/api` (keep `id` and `prevId`), then `pnpm db:generate` must
  report no changes.
- Deployment: Vercel (Nitro preset `vercel`, functions in `fra1`) with Neon
  Postgres in `eu-central-1`. The app uses the pooled `DATABASE_URL`,
  `drizzle-kit` the direct `DATABASE_URL_UNPOOLED`. On Vercel the build
  migrates (`vercel.json`) and the start plugin does nothing.
- The PDF report is rendered with react-pdf
  (`server/components/worktime/report/`, styles in
  `server/methods/worktime/reports/createReportStyles.ts`). It is text and
  hairlines only, in neutral greys
  (`server/constants/worktime/REPORT_COLORS.ts`): no
  project colours, no filled areas. It has no CSS, so
  `shadcn/no-inline-styles` is off for that folder only. react-pdf stays an
  external, traced package (`traceDeps`), because pdfkit reads its fonts from
  its package directory.
- Shared code (constants, types, formatting) lives in `src/` and is imported
  by the server through `@/`.

## Routing

- Use TanStack Router with file-based routing in `src/routes/`. Keep route
  files thin: export the framework-required named `Route` using
  `createFileRoute`, and put page components in `src/components/` following
  CODESTYLE.md. Use `Outlet` in layouts for nested routes.
- `__root.tsx` renders an `Outlet` and the website 404 (`NotFoundFrame`);
  `_site/route.tsx` is the website frame, `admin/route.tsx` the admin frame,
  `admin/<id>/route.tsx` the frame of an app (Worktime: its shell).
- `src/methods/routing/createApplicationRouter.ts` creates the router for the
  client and the server; `router.d.ts` registers its type.
- The Vite plugin runs before the React plugin and enables automatic code
  splitting. `pnpm dev` and `pnpm build` regenerate `src/routeTree.gen.ts`.
  Commit it, but never edit or format it manually.
- After adding or renaming routes, run `pnpm build` before typechecking or
  linting so the generated route types are up to date.
