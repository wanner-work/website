# Changelog

## 0.3.0

- Sign-in for the admin with Better Auth: one account with username and
  password, plus passkeys. The first start creates the account, then sign-up
  is closed.
- Account page under `/admin/account`: profile, passkeys and API keys.
- `/rpc` needs a session; `/mcp` needs an API key and is reachable from
  anywhere.
- Entries belong to a user: every user has their own timer, new entries and
  overlap warnings are per user, while everyone sees and edits all entries.
  A person column and filter appear when there is more than one account,
  on the entries and the reports page.
- The PDF report names the person: in the subtitle when it covers one, in a
  column of the entries when it covers several.
- Signed-in users add and remove other accounts under Account; existing
  entries go to the first account.

## 0.2.0

- Merge the wanner.work website: the portfolio is served at `/`, prerendered
  by Nitro through an SSR service, with a real 404 status and a sitemap.
- Admin area at `/admin` with an app overview; Worktime moves to
  `/admin/worktime`.
- Worktime takes on the look of the website: beige and charcoal palette,
  hairlines, square corners, muted project colours, a tab bar instead of the
  icon rail.

## 0.1.0

- Clients, projects with curated colours, archiving.
- Timer (one at a time) and manual entries, rounding, midnight split,
  overlap warnings, timer in the browser tab.
- Dashboard, entries, reports with charts and a branded PDF report.
- oRPC v2 API on `/rpc` and the same procedures as MCP tools on `/mcp`.
- Postgres in Docker with Drizzle; interaction sounds with ruido.
