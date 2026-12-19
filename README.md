# worktime · wanner.work

Persönliche Zeiterfassung: Kunden und Projekte anlegen, Zeit per Timer oder
nachträglich erfassen, auswerten und als gebrandeten PDF-Rapport exportieren.
Alles ist auch als MCP-Server für Agents erreichbar.

Läuft lokal, ohne Authentifizierung.

## Stack

- [vite-starter](https://github.com/wanner-work/vite-starter): Vite 8,
  React 19 (TanStack Redact), TanStack Router, Tailwind v4, oxlint, oxfmt
- [Nitro](https://nitro.build) v3 als Vite-Plugin fürs Backend (`server/`)
- [oRPC](https://orpc.dev) v2 (Beta): RPC unter `/rpc`, typisierter Client
  mit TanStack Query
- [MCP](https://modelcontextprotocol.io): dieselben oRPC-Prozeduren als Tools
  unter `/mcp` (Streamable HTTP, `@orpc/mcp`)
- Postgres 17 in Docker, [Drizzle ORM](https://orm.drizzle.team)
- PDF-Rapport mit [@react-pdf/renderer](https://react-pdf.org)
- Interaktions-Sounds mit [ruido](https://ruido.ana.sh)

## Loslegen

```sh
pnpm install
pnpm db:up        # Postgres auf 127.0.0.1:54310
pnpm dev          # App auf http://localhost:4310
```

Migrationen laufen beim Start des Servers automatisch. Manuell:
`pnpm db:migrate`. Nach Schemaänderungen in `server/database/schema/`:
`pnpm db:generate`.

| Script           | Zweck                                       |
| ---------------- | ------------------------------------------- |
| `pnpm dev`       | Dev-Server (App + API + MCP) auf Port 4310  |
| `pnpm build`     | Produktions-Build nach `.output/`           |
| `pnpm start`     | Build starten (`node .output/server/...`)   |
| `pnpm db:up`     | Datenbank-Container starten                 |
| `pnpm db:down`   | Datenbank-Container stoppen (Daten bleiben) |
| `pnpm db:studio` | Drizzle Studio                              |
| `pnpm typecheck` | TypeScript                                  |
| `pnpm lint`      | oxlint                                      |
| `pnpm format`    | oxfmt                                       |

## Funktionen

- **Kunden → Projekte → Einträge.** Projekte haben eine Farbe aus einer
  kuratierten Palette. Archivierte Kunden und Projekte verschwinden aus der
  Auswahl, bleiben aber in Auswertungen. Gelöscht werden kann nur, was leer
  ist.
- **Timer.** Es läuft immer höchstens einer; ein neuer Start stoppt den
  laufenden. Die Laufzeit steht im Browser-Tab.
- **Nachtragen** von abgeschlossenen Zeitblöcken (Von–Bis), mit
  Live-Warnung bei Überschneidungen.
- **Rundung** (aus, 5, 10, 15 Minuten; kaufmännisch, auf, ab) beim Speichern.
- **Mitternacht:** Einträge über Mitternacht (Europe/Zurich) werden geteilt,
  damit jeder Eintrag genau einem Tag gehört.
- **Auswertung** nach Woche, Monat, Jahr oder freiem Zeitraum, gefiltert nach
  Kunde und Projekten, mit Verlauf, Verteilung und PDF-Rapport.

## MCP

Endpoint: `http://localhost:4310/mcp` (nur von localhost erreichbar).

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

Tools heissen nach dem Router-Pfad, z. B. `timer_start`, `entries_create`,
`reports_summary`, `reports_pdf`. Lesende Tools sind als `readOnly`,
löschende als `destructive` markiert.
