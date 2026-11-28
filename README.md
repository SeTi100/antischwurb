# antischwurb

Statische Website mit automatisch aktualisierten, geprüften Daten.

- **Seite:** Cloudflare Workers (statische Assets): Build `npm run build` → `dist/`, Deploy `npx wrangler deploy` (Konfiguration in `wrangler.jsonc`).
- **Daten:** GitHub Actions (`.github/workflows/update-data.yml`) führt `fetch → process → validate` in Python aus und committet nur geprüfte Daten.

## Text-Linter

`python -m tools.textlint [Pfade]` prüft alle `.md`/`.mdx` unter `src/content/` gegen `rules/05-kommunikation.yaml` (läuft in der CI bei jedem PR).

- **Fehler (CI rot):** gesperrte Wörter (z. B. „Schwurbler“), fehlende Pflichtabschnitte auf Widerlegungs-Seiten (`src/content/behauptungen/`).
- **Warnung:** Prüfwörter (z. B. „vielleicht“, „innert“), Satzlänge, Flesch-Amstad, Wiener Sachtextformel 4, Wortzahlen.
- Pflichtabschnitt gilt als vorhanden, wenn es den Frontmatter-Schlüssel (z. B. `kurzantwort`) oder die Überschrift `## <ui_titel>` (z. B. `## Was daran stimmt`) gibt. Beispiel: `tests/fixtures/behauptungen/beispiel.md`.

## Lizenzen

Code: [MIT](LICENSE). Eigene Texte und Grafiken: CC BY 4.0, mit Ausnahmen für NC-Datengrundlagen, siehe [CONTENT-LICENSE.md](CONTENT-LICENSE.md). Fremde Rohdaten: Original-Lizenz, siehe [data/raw/LICENSES.md](data/raw/LICENSES.md).
