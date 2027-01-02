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
  (English), `/admin/settings` the admin settings (English: sounds per
  browser and the MCP connection), `/admin/worktime/*` the time tracking
  (German, de-CH, Swiss spelling without "ß"), `/admin/pushups` the push-up
  challenge (German, de-CH), `/admin/invoices/*` the invoices (German,
  de-CH), `/admin/clients` the clients and projects (German, de-CH) and
  `/admin/users` the accounts (English). The admin renders on the client only
  and needs a session (see Authentication). Every app follows the mini app pattern (see Apps).
- One look for everything: the calm palette of the website, derived from the
  logo (beige, paper, warm charcoal, ink). Theme tokens in
  `src/styles/style.css`: `background`, `foreground`, `muted`, `faint`,
  `line`, `surface`, `skeleton` (loading placeholders, between surface and
  background), plus `bar`, `danger` and `warning` for Worktime. No
  accent or saturated colours, square corners, hairlines instead of shadows.
  The only per-item colours are the muted project colours of Clients
  (`src/constants/clients/PALETTE.ts`, mirrored as `--color-project-*` and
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
Worktime (time tracking), Push-ups (a daily challenge), Invoices (with a
Swiss QR-bill), Clients (the clients and projects the others use) and Users
(the accounts).
Every app follows the same pattern, so a new one is added the same way and
the overview, header, API and MCP pick it up from its entry.

- **Id:** a stable, lowercase id (`worktime`). It names everything below:
  the route `/admin/<id>`, the `<id>/` domain folders, the router namespace,
  the MCP prefix and the Postgres schema. Never change it once deployed.
- **Entry file:** `src/constants/apps/<ID>.ts`, typed with `AdminApp`
  (`src/interfaces/admin/AdminApp.ts`): `id`, `name`, `to`, `summary`,
  `language` (of the interface). Entries and `APPS` contain only data and
  type imports: the server uses them for access checks and must never load
  React components through them. Client-only views are registered by app id
  in `src/constants/admin/APP_VIEWS.ts` (`AppView`: `preview` and an
  optional `indicator`).
  Register it in `src/constants/APPS.ts`; the order there is the order on
  `/admin`. The overview, its counts and the breadcrumb in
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
  Apps don't import from each other, except from `clients`: Worktime and
  Invoices build on it. Other shared code moves to `admin` or `auth`
  or a neutral folder (`forms`, `ui`, `text`) first. Shared building blocks of
  the admin: `src/components/admin/ui/` (Button, Input, Field, Select,
  Dialog, ...), the filter pattern of every page (`FilterRow`: period or
  view on top, `FilterSearch` and quiet `Select`s as joined cells in one
  hairline frame below, reset on the right and, as `action`, the button
  whose outcome the filters shape, e.g. the PDF report),
  `src/components/admin/settings/`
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
  manages other people and holds nothing app-specific. An API key opens only
  the apps currently permitted to its owner. `/admin/settings` holds the global
  preferences of the admin: sounds per browser and the MCP connection;
  nothing app-specific (app settings stay in the app, e.g. the rounding and
  report sender in Worktime).
- **Access:** Better Auth's admin plugin owns the roles `admin` and `normal`.
  Admins open every app and manage users; normal accounts open only apps
  granted in `users.app_access` (user id × app id). Users itself is
  admin-only. `getAccess` reads the current role and grants from Postgres
  and uses Better Auth's permission check; `guardApp` protects whole app
  routers for both RPC and MCP. `users.access` supplies the same result to
  the overview, header and route guard. New accounts have no grants by
  default. Account changes cannot remove the acting admin's own role.

## Admin interface

Rules for every screen below `/admin` (all apps, account, settings, users).
Check each change against them, and apply a change of a shared pattern to
every page that uses it.

### Text

- Delete all text the user can act without. No sublabels under headings,
  rows or options; secondary explanations go into an `InfoTip` (tooltip on
  an info icon), never onto the page.
- Words users understand, one term per concept everywhere. No codebase
  details or jargon. Never show a raw server error: say in the app's
  language what happened and how to recover.
- Each fact once per page. One visible label per input; text below an
  input only for a validation error.
- Plain, literal copy: no slogans, cute headings or "X, not Y". Buttons name
  the exact action ("Projekt anlegen", "Eintrag speichern"), pending labels
  follow "Wird gespeichert …".
- No eyebrow labels, zero-padded numbers ("01") or all caps. Never join
  values with separator characters (`a · b`, `a | b`): lay them out as
  separate elements with a gap.

### Less UI

- As minimal as reasonably possible. No KPI tiles, unnecessary counts,
  timestamps or share bars the user can't act on.
- Fewest borders possible, never nested. No coloured left borders, glows,
  gradients, pulsing dots or decorative icons (no icons in tabs or
  headings, never a sparkles icon).
- Colour only for meaning (the project colours, danger,
  warning). A badge only for an exception the user must notice.
- Hide a section that doesn't apply. An empty state with an action only
  when the user can add the missing data.

### Layout

- Proximity: related items close together, larger gaps between groups.
  Each control sits next to the thing it changes.
- One dominant element per view, one filled primary button per view.
- Main content above the fold on a 14-inch laptop (1440×900); check 390px
  phones too. Phones keep the desktop structure, stacked, with 44px touch
  targets and nothing that only appears on hover.
- Every page sits in `Page` (`src/components/admin/ui/Page.tsx`: margin to the
  frame, gap between sections) and starts with `PageHeader`. An app with a
  shell renders `Page` there, its pages don't. Never set the margin by hand.
- Use the available width before wrapping or truncating. Align exactly; sibling controls have the same
  size.
- No layout shift: reserve space for loading, hover and selected states,
  never change font weight on selection.
- Monospace only for literal machine text (code, URLs, keys). Times,
  dates, figures and menu options use the body font with `tabular-nums`.

### Kits

Build screens from the shared kits; never a page-specific copy.

- **Lists and tables:** rows the user clicks, expands or chooses sit in a
  framed list or framed table (`src/components/admin/ui/list/`,
  `src/components/admin/ui/table/`): one hairline frame, hairlines between
  rows from edge to edge, row content inset, the hover surface fills one
  row, the whole row is the target with a cue visible before hover
  (chevron or a muted action label like «Bearbeiten»). Tables have a quiet
  header row in the body font. Static lists keep open hairlines with flush
  content and no hover. Below `md` a table becomes a framed list of
  two-line rows. Cap long lists with «Mehr anzeigen».
- **Dialogs:** every modal uses the dialog kit
  (`src/components/admin/ui/dialog/`): a centred modal on wide screens, a
  bottom sheet that follows the finger below 40rem; `AlertDialog` for
  confirmations. Never nest modals and never use `window.confirm`: a
  dialog asks for confirmation in its own content (a confirm step).
- **Tooltips:** `Tooltip` for icon-only controls (never a `title`
  attribute), `InfoTip` for secondary explanations. Both open on tap.
- **Selects:** the `Select` kit (Base UI), body font, options grouped where
  useful (projects by client).
- **Periods:** everything shown per week, month or year uses the period kit
  (`src/components/admin/period/`, `usePeriod`): the period as the title
  flush left; back, «Heute» and forward as joined cells in one hairline
  frame, and the view switch (`Segmented`, framed the same way) on the
  right; all in the URL. Controls never float as loose ghost buttons. A page
  can add the `all` view («Alles»): from the month of the first entry to the
  end of the current month, from its entry bounds; no step controls.
- **Figures:** numbers that change animate with NumberFlow
  (`src/components/admin/figure/`); durations as `h:mm`.

### Loading and data

- All server data goes through TanStack Query. Query options come from
  shared factories (`src/methods/worktime/queries/`), so every consumer of
  the same data shares one cache entry. Never a `fetch` in a component.
- Writes use `useMutation` in the app's mutation hooks
  (`src/hooks/worktime/`): invalidate exactly the affected keys and await
  it before closing a dialog, so the next view is already fresh. Optimistic
  updates where the result is certain (the timer).
- The loading bar under the admin header (`LoadingBar`) runs while
  something the user waits for loads: the first load of a query key and
  every mutation. Background refreshes and polling don't move it.
- First load: one skeleton that matches the final layout (`Skeleton`),
  never chained skeletons, never a flash of the empty state. A change of
  period or filter keeps the previous view on screen (dimmed, not hidden)
  until the new data is there, then swaps it at once: render labels, axes
  and data from the same settled snapshot (`useSettled`), never new labels
  over old data. Prefetch what is likely next (the neighbouring periods,
  the page behind a hovered tab).
- Tabs, periods, filters and search live in the URL. Search inputs keep
  local state and write the URL debounced.
- Sounds: ruido. `useBind()` in `AdminLayout` plays the cue in `data-ruido`
  on buttons, selects and links on every admin page; form fields (`input`,
  `textarea`) carry no `data-ruido` attribute, so focusing and typing in them
  makes no sound. Outcomes (`success`, `warning`, `error`) are played by
  toasts. Preferences are per browser (`/admin/settings`,
  `useSoundSettings`).

## Users

- Entry `src/constants/apps/USERS.ts`, page `src/components/users/UsersPage.tsx`
  at `/admin/users`, router `server/routers/users.ts`. Accounts and roles
  belong to Better Auth in `public`; app grants live in `users.app_access`.
  The user dialog edits the role and app grants along with account details.
  `lockAdmins` serializes demotions/removals and rechecks the acting admin.
- Create (`users.create`: Better Auth admin plugin on the server), change
  name, username and e-mail (`users.update`, with the
  username rules of the plugin: stored lowercase, shown as entered), set a
  new password for someone else (`users.password`: hashed by Better Auth,
  ends their sessions) and remove (`users.remove`). Your own password is
  changed under Account, and you can't remove yourself.
- Only `users.list` is an MCP tool, a shared directory for app users rather
  than a management endpoint; roles and grants are returned only to admins.
  `users.access` returns only the caller's role and grants over RPC.
  `users.remove` refuses while an app keeps
  data of that person (Worktime entries, Push-ups challenges); a new app with
  data of a person adds its check there. This is the one place that reads
  other apps' tables.

## Push-ups

- Entry `src/constants/apps/PUSHUPS.ts`, page
  `src/components/pushups/PushupsPage.tsx` at `/admin/pushups` (one page, no
  shell), card cover `PushupsPreview`, router `server/routers/pushups.ts`.
- Tables in the Postgres schema `pushups`: `challenges` (one person each; a
  partial unique index allows one without `ended_at` per user) and `sets`
  (push-ups done at once, with the `day` they count for). Days are `date`
  columns, calendar days in `Europe/Zurich` (`getDayKey`, `shiftDay`,
  `daysBetween` in `src/methods/pushups/days/`).
- Rules: day n asks for `start_count + n - 1` (start default 50,
  `src/constants/pushups/PUSHUPS.ts`). The sets of a day add up; confirming a
  day (`pushups.days.confirm`) stores the rest as one set. Only today and
  yesterday are open for writes, so yesterday can be finished until
  midnight. A day still short once the day after it has ended ends the
  challenge (`missed`).
- `server/methods/pushups/getChallengeState.ts` computes everything from the
  sets on read, the missed day too; `closeChallenge` stores the end
  (`ended_on`, `end_reason`) when a new challenge starts or one is ended by
  hand. Every write returns the new state.
- Everyone sees every challenge (`pushups.challenge.list`), writes act on
  `context.user`. Sets and confirmations are optimistic
  (`src/hooks/pushups/usePushupMutations.ts`, `changeDay`).
- Finishing a day plays the burst (`ChallengeBoard` → `DayPanel` →
  `Celebration`): the panel turns to ink, a check draws itself, hairlines
  shoot out (`animate-ray`, `animate-open` in `style.css`), the figure pops
  (Web Animations), the strong `success` cue plays and phones buzz. Replays
  mount fresh elements through a keyed list: changing the `key` of a single
  child leaves stale nodes behind in the redact runtime.

## Clients

- Entry `src/constants/apps/CLIENTS.ts`, page
  `src/components/clients/ClientsPage.tsx` at `/admin/clients` (one page, no
  shell), card cover `ClientsPreview`, router `server/routers/clients.ts`
  (`clients.*` for clients, `clients.projects.*`).
- Tables in the Postgres schema `clients` (`clientsSchema`): `clients` with a
  structured address and `projects`. `worktime.entries` and
  `invoices.bills` refer to them.
- The only place where clients and projects are created or changed. Other apps
  pick them (`ProjectSelect`, `clientsQuery`, `projectsQuery`) and link here
  with `ManageLink`, never with a form of their own. The link opens a new tab
  and the pickers refresh on the way back.
- Access: `clients.list` and `clients.projects.list` are open to everyone with
  Clients, Worktime or Invoices; writing needs Clients.
- The address may be empty; issuing an invoice asks for postal code and city.
  Input follows the limits of the QR-bill (`addressSchema`); output doesn't,
  older names may break them.
- `removable` is false while a project, time entry or invoice refers to the
  record (archive it then). `findClients` and `findProjects` read the tables
  of the other apps for that; a new app that refers to them adds its check
  there.

## Invoices

- Entry `src/constants/apps/INVOICES.ts`, tabs and pages in
  `src/components/invoices/` (`bills`, `settings`), card cover
  `InvoicesPreview`, router `server/routers/invoices.ts`.
- Tables in the Postgres schema `invoices`: `bills` (the
  invoices), `positions` (their lines, prices in centimes) and `settings`
  (one row: sender, IBAN, payment period). The API takes and returns francs.
  Invoices are shared by everyone with access; there is no link to time entries
  and no VAT. `text` is a free text with paragraphs above the lines, `note` a
  remark below the total.
- The repository is public: the sender's address and IBAN are entered in the
  settings and never appear in code, defaults, migrations or tests.
- `kind` is `invoice` or `expenses` (money paid in advance, one line per
  `period`, e.g. a year). Columns nobody filled are left out of form and PDF.
- States: draft → open → paid, each step reversible
  (`invoices.bills.status`). Issuing (`issueBill`) gives the number
  (`2027-001`, per year of the invoice date, kept for good; the locked
  settings row serializes it) and freezes sender and recipient on the
  invoice. Only drafts can be edited or deleted.
- QR-bill (SIX Implementation Guidelines 2.4): `createQrPayload` writes the
  code, `createReference` the creditor reference (SCOR) from the number,
  `PaymentSlip` draws the prescribed layout in Liberation Sans (Arimo) at the
  bottom of the last page. Places, sizes and fonts there are fixed by the
  standard. Addresses are structured and limited to its characters
  (`addressSchema`). A QR-IBAN is refused, it would need a QR reference.
  After changing any of it, render a PDF and read the code back.

## Worktime

- Data model: clients → projects (both in Clients) → entries. An entry
  without `endedAt` is the running timer; a partial unique index allows only
  one. All day boundaries are in `Europe/Zurich` (`src/constants/worktime/TIME.ts`).
- Every write that stores time goes through
  `server/methods/worktime/entries/storeInterval.ts`: it rounds the duration
  (settings), splits at midnight and returns overlapping entries.
- Clients and projects belong to Clients. Tables in the Postgres schema
  `worktime`: `entries`, `settings` (one row, shared by all users).
- Entry: `src/constants/apps/WORKTIME.ts`, card cover `WorktimePreview`,
  header indicator `TimerChip`.
- Frame: `AdminLayout` (admin header with breadcrumb and the app indicators,
  query client, toasts) → `Shell` (tab bar, timer in the tab title).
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
  `/admin/login` without a session and the RPC client does the same on a 401. Auth tables are in `server/database/schema/` (user, session, account,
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
- PDFs share their look: colours, base styles, fonts and the header are in
  `server/{constants,methods,components}/pdf/`; apps add their own columns.
  Text from a `render` function needs `lineHeight: 0`, or react-pdf drops it.
- The PDF report is rendered with react-pdf
  (`server/components/worktime/report/`, styles in
  `server/methods/worktime/reports/createReportStyles.ts`). It is text and
  hairlines only, in neutral greys
  (`server/constants/pdf/PDF_COLORS.ts`): no
  project colours, no filled areas. It has no CSS, so
  `shadcn/no-inline-styles` is off for the PDF folders only. react-pdf stays an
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
