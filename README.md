# antischwurb

Statische Website mit automatisch aktualisierten, geprüften Daten.

- **Seite:** Cloudflare Pages baut mit `npm run build` nach `dist/`.
- **Daten:** GitHub Actions (`.github/workflows/update-data.yml`) führt `fetch → process → validate` in Python aus und committet nur geprüfte Daten.
