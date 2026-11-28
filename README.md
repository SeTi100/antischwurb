# antischwurb

Statische Website mit automatisch aktualisierten, geprüften Daten.

- **Seite:** Cloudflare Workers (statische Assets): Build `npm run build` → `dist/`, Deploy `npx wrangler deploy` (Konfiguration in `wrangler.jsonc`).
- **Daten:** GitHub Actions (`.github/workflows/update-data.yml`) führt `fetch → process → validate` in Python aus und committet nur geprüfte Daten.
