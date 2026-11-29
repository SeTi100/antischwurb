# antischwurb

Statische Website mit automatisch aktualisierten, geprüften Daten.

- **Seite:** [Astro](https://astro.build/) 7 (statisch, `astro.config.mjs`, Seiten in `src/pages/`) auf Cloudflare Workers (statische Assets): Build `npm run build` → `dist/` (danach prüft `tools/build-report.mjs` das 50-KB-Budget der Startseite und dass keine fremden Fonts/CDNs eingebunden sind), lokal `npm run dev`, Deploy `npx wrangler deploy` (Konfiguration in `wrangler.jsonc`).
- **Daten:** GitHub Actions (wöchentlich; ohne Datenänderung spätestens alle 45 Tage ein Heartbeat-Commit auf `data/status.json`, damit GitHub den Zeitplan nicht nach 60 Tagen pausiert) (`.github/workflows/update-data.yml`) führt `fetch → process → validate` in Python aus und committet nur geprüfte Daten.

## Inhalte und Schemas

Inhalte liegen in `src/content/` (`quellen/`, `behauptungen/`, `bereiche/`, `grafiken/`, `glossar.yaml`). `src/content/schemas.ts` beschreibt jedes Feld (Zod), `src/content.config.ts` bindet die Schemas ein und prüft Querverweise. Ein Literatur-Eintrag mit Datenart, ein Datensatz ohne Datenart oder ein Verweis auf eine fehlende Quelle bricht den Build ab. Tests: `npm test`.

## Header und Weiterleitungen

`public/_headers` setzt die CSP (`default-src 'self'`, kein Inline-Code), Sicherheits-Header und Cache-Regeln (`/_astro/*` ein Jahr, `/sw.js` no-cache). `public/_redirects` leitet `/themen/methoden-datenarten/` per 301 auf `/methodik/` um. Der Build-Report prüft Inline-Code und die Free-Plan-Limits von Cloudflare (20 000 Dateien, 25 MiB je Datei, `_headers`/`_redirects`-Regeln).

## Barrierefreiheit (Browser-Tests)

`tests/e2e/barrierefreiheit.spec.ts` prüft jede Seite in `dist/` mit [axe-core](https://github.com/dequelabs/axe-core-npm/tree/develop/packages/playwright) (WCAG 2.2 A/AA, hell und dunkel, Desktop und Handy), mit reduzierter Bewegung (keine Übergangs- oder Animationsdauer über 0,01 ms) und ohne JavaScript (Hauptinhalt und gleiche Überschriften). Neue Seiten werden automatisch mitgeprüft. Lokal: `npm run build`, `npx playwright install chromium`, `npm run test:e2e`. In CI läuft der Job `barrierefreiheit`.

## Lighthouse

Der CI-Job `lighthouse` misst bis zu 5 Seiten aus `dist/` mit [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) (mobil, je 3 Läufe, Median). Der PR wird rot bei Performance unter 90, Accessibility unter 95, LCP ab 1,8 s oder CLS über 0 (Schwellen in `lighthouserc.json`, Gate G6/G7 in `research/12-launch-plan.md`). Die Berichte liegen 14 Tage als Artefakt `lighthouse-berichte` am Lauf; sie werden nirgends hochgeladen. Lokal: `npm run build`, dann `npx @lhci/cli@0.16.1 autorun`.

## Live-Check (Betrieb)

`.github/workflows/live-check.yml` ruft täglich um 05:43 UTC `python -m tools.live_check` auf. Geprüft werden auf `https://antischwurb.seti100m.workers.dev`: Startseite, `/inhalte.json` und bis zu 3 interne Links antworten mit 200; die Header aus `public/_headers` sind gesetzt (Startseite und eine Datei unter `/_astro/`); canonical zeigt auf die Live-Adresse; `/themen/methoden-datenarten/` leitet per 301 um; `/data/status.json` ist höchstens 52 Tage alt (45-Tage-Heartbeat plus eine Woche). Bei einem Befund entsteht ein Issue «Live-Check: Befund auf der Live-Seite» mit Label `betrieb` (E-041); weitere Befunde kommen als Kommentar dazu, und der nächste grüne Lauf schliesst das Issue. Testen: Workflow manuell starten und unter `basis_url` eine falsche Adresse eintragen.

## Text-Linter

`python -m tools.textlint [Pfade]` prüft alle öffentlichen Texte unter `src/content/` (Behauptungen als `.md`, dazu die Textfelder in `seiten/`, `bereiche/`, `grafiken/`, `quellen/` und `glossar.yaml`) gegen `rules/05-kommunikation.yaml`; welche YAML-Felder nicht öffentlich sind, die Ausnahmen für Ersatz-Umlaute und die Namensliste stehen in `rules/textlint-listen.yaml` (läuft in der CI bei jedem PR).

- **Fehler (CI rot):** gesperrte Wörter (z. B. „Schwurbler“), Genderzeichen wie „:innen“ oder Binnen-I (F-15, neutrale Formen wie „Forschende“ verwenden), fehlende Pflichtabschnitte auf Widerlegungs-Seiten (`src/content/behauptungen/`).
- **Warnung:** „ß“ und „…“ (Schweizer Rechtschreibung, F-13: „ss“ und «…»), Prüfwörter (z. B. „vielleicht“, „innert“), Satzlänge, Flesch-Amstad, Wiener Sachtextformel 4, Wortzahlen.
- Pflichtabschnitt gilt als vorhanden, wenn es den Frontmatter-Schlüssel (z. B. `kurzantwort`) oder die Überschrift `## <ui_titel>` (z. B. `## Was daran stimmt`) gibt. Beispiel: `tests/fixtures/behauptungen/beispiel.md`.

## Lizenzen

Code: [MIT](LICENSE). Eigene Texte und Grafiken: CC BY 4.0, mit Ausnahmen für NC-Datengrundlagen, siehe [CONTENT-LICENSE.md](CONTENT-LICENSE.md). Fremde Rohdaten: Original-Lizenz, siehe [data/raw/LICENSES.md](data/raw/LICENSES.md).
