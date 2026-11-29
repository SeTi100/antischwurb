# `research/10-plan.md` – Umsetzungsplan «antischwurb» (P10, vorgezogen)

**Stand:** `2026-11-28` · **Maschinenlesbar:** `research/10-backlog.yaml` · **Eingaben:** `research/00`–`08` (ohne `09`, da P9 nach dem Bau folgt: `E-032`, `E-035`) und Repo `SeTi100/antischwurb` (main `e4d8b3e`)

## 0. Kurzfassung

- **Ablauf:** P10 (dieses Dokument) → MVP-Bau in 5 Meilensteinen `M0`–`M4` → P9 Red Team auf der laufenden Seite → Phase 2 (`M5`).
- **Backlog:** 46 Arbeitspakete für Agent-Sitzungen (`WP-001`–`WP-046`, davon 1 optional) und 6 Schritte für den Projektinhaber (`T-01`–`T-06`). Jedes Paket hat Ziel, Eingaben, Ergebnis, prüfbare Abnahmekriterien, Abhängigkeiten und Aufwand (S/M/L).
- **Abdeckung:** Die MVP-Definition (Kap. 2) ist vollständig auf Pakete verteilt: 19/19 Behauptungsseiten, 16/16 Grafiken, 40/40 Grafik-Datensätze, 60 Quellenseiten, alle Funktionen (Tabelle `abdeckung` in `10-backlog.yaml`).
- **Pflichtpunkte aus P6/P8:** `W-09`-Build-Test → `WP-013`; `rules/`-Sync `A-P8-07` → `WP-002`; GCB-Nachführung `E-019` → `T-03` + `WP-030`; 54-Sätze-Prüfliste für P9 → `WP-044`; Workers-Limits → geprüft (Kap. 1.3) + `WP-004`; ECharts `customValues` → `WP-015`.
- **Neue Entscheidungen:** `E-033` (WGMS-Gletschergrafik), `E-034` (keine Pro-Kopf-Ansicht im MVP), `E-035` (P10 vorziehen) in `00-entscheidungen.md` eingetragen.
- **Nachtrag 2026-11-29 (`E-042`):** Prüfung `13-plan-pruefung.md` übernommen: `WP-047`–`WP-051`, `B-08`, `B-09`, Epics `E2-10`, `E2-11`; Reihenfolge siehe dort Kap. 8.
- **Entscheidungen nach P10 (Tim, 2026-11-28):** `E-036` `research/` ins Repo, `E-037` immer neueste GCB-Ausgabe, `E-038` Seite vor P9 bekannt machen, `E-039` Prüf-Markierung bei neuen Daten (`WP-046`). Keine Frage offen.

## 1. Ausgangslage

### 1.1 Was im Repo schon steht (geprüft am `2026-11-28`)

| Bereich | Ist-Stand im Repo | Soll laut 06/08 | Paket |
| :--- | :--- | :--- | :--- |
| Build | `scripts/build.mjs` kopiert `site/` nach `dist/` (ohne Abhängigkeiten) | Astro 7 + ECharts 6, statisch | `WP-003` |
| Hosting | `wrangler.jsonc` (Static Assets `./dist`, `previews`) | dazu `_headers`, `_redirects`, Limit-Test | `T-01`, `WP-004` |
| Pipeline | `pipeline/fetch.py`, `process.py`, `validate.py`, `status.py` als Platzhalter | Fetcher für 40 Datensätze, Manifeste, 3 Speicherklassen | `WP-010`–`WP-014`, `WP-024`–`WP-030` |
| Daten-Workflow | `update-data.yml`: montags + manuell, Fehler-Issue `daten-fehler`, 45-Tage-Heartbeat | bleibt, wird nur genutzt | – |
| CI | `ci.yml`: pytest, validate, Text-Linter, Build | dazu Lizenz-Guard, Schemas, cite-Prüfung, Limits | `WP-009` |
| Linter | `tools/textlint.py` + `rules/05-kommunikation.yaml` (ohne `gender_sonderzeichen_muster`, `anrede_verboten`) | Stand von `research/05-kommunikation.yaml` | `WP-002` |
| Lizenzen | `LICENSE` (MIT), `CONTENT-LICENSE.md` (CC BY 4.0 + NC-Tabelle), `data/raw/LICENSES.md` (leer) | Tabelle wächst mit jedem Fetcher | laufend |
| Inhalte | keine (`src/content/` fehlt) | 19 Behauptungen, 60 Quellen, 16 Grafiken u. a. | `WP-005`, `WP-006` |
| Recherche | nur lokal im Ordner `research/` | ganzer Ordner im Repo (`E-036`) | `WP-001` |

### 1.2 Arbeitsfestlegungen P10 (Abweichungen zur Skizze in 06 Kap. 9)

| ID | Festlegung | Grund |
| :--- | :--- | :--- |
| **A-P10-01** | Pfade bleiben wie im Repo: `pipeline/` (statt `scripts/fetch_data.py` usw.), `pipeline/fetchers/<id>.py`, `pipeline/import_manual.py`, `tools/textlint.py` (statt `scripts/lint_content.py`), `tools/check_licenses.py`, `pipeline/requirements.txt` (nicht im Wurzelordner, sonst installiert Cloudflare die Python-Pakete bei jedem Build). | Bestehender, gemergter Stand; gleiche Funktion. |
| **A-P10-02** | Der Linter liest `rules/05-kommunikation.yaml` (Kopie), nicht `research/05-kommunikation.yaml`. Ein CI-Test meldet Abweichungen zwischen beiden Dateien, sobald `research/` im Repo liegt. | Öffentliche Regeln bleiben stabil, Abweichungen fallen trotzdem auf. |
| **A-P10-03** | Kein `deploy.yml`: Cloudflare Workers Builds (Git-Verbindung) baut und veröffentlicht. Damit braucht GitHub kein Cloudflare-Token. | Passt zu `E-018` (keine Secrets) und zum bestehenden Setup. |
| **A-P10-04** | Daten-Lauf bleibt **wöchentlich** (montags) statt monatlich. | Monatsreihen erscheinen zu unterschiedlichen Tagen; die 35-Tage-Warnung der FreshnessBadge wäre bei monatlichem Lauf knapp. Kosten: keine (öffentliches Repo). |
| **A-P10-05** | Inhalte werden **nicht abgetippt**, sondern per `tools/import_p8.py` aus `08-seiten.yaml` erzeugt. Änderungen an Texten danach direkt in `src/content/`; `08-seiten.yaml` bleibt Planungsstand. | Keine Übertragungsfehler bei 148 Belegen. |
| **A-P10-06** | Feld-Mapping 08 → Linter: `antwort_ein_satz`→`kurzantwort`, `was_stimmt`→`wahrer_kern`, `gegen_gegenargumente`→`haeufige_nachfragen`, `quellen_ids`→`quellen_rohdaten`. | Feldnamen in `rules/05-kommunikation.yaml`. |
| **A-P10-07** | Ab `M2` werden noch nicht fertige Behauptungsseiten als Entwurf gebaut, aber nicht verlinkt und nicht in der Sitemap geführt. | Seite kann früh live sein, ohne halbe Seiten zu zeigen. |

### 1.3 Free-Plan-Limits Cloudflare Workers Static Assets (P6-[UNGEPRÜFT] Nr. 1, jetzt geprüft)

Geprüft am `2026-11-28` in der Cloudflare-Doku:

| Grenze | Free Plan | Quelle |
| :--- | :--- | :--- |
| Dateien je Worker-Version | 20 000 | [Workers Limits](https://developers.cloudflare.com/workers/platform/limits/), [Changelog 2025-09](https://developers.cloudflare.com/changelog/post/2025-09-02-increased-static-asset-limits/) |
| Grösse je Datei | 25 MiB | [Workers Limits](https://developers.cloudflare.com/workers/platform/limits/) |
| Anfragen an statische Assets | kostenlos und unbegrenzt; zählen nicht zum Tageslimit von 100 000 Worker-Anfragen | [Billing and limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) |
| `_headers` | unterstützt, max. 100 Regeln, 2 000 Zeichen je Zeile | [Headers](https://developers.cloudflare.com/workers/static-assets/headers/) |
| `_redirects` | unterstützt, max. 2 000 statische + 100 dynamische Regeln | [Redirects](https://developers.cloudflare.com/workers/static-assets/redirects/) |

**Folge:** Der MVP liegt weit darunter (geschätzt unter 1 000 Dateien; grösste Datei < 1 MB, weil Rohdaten über 10 MB nie in `dist/` gelangen). `WP-004` baut einen CI-Test mit diesen Werten ein. Der 301 für `/methodik/` (`A-P8-02`) läuft über `_redirects`. Vertrauen: HOCH (Herstellerdoku, aber Plattform kann Limits ändern).

## 2. MVP-Definition

### 2.1 Im MVP

- **Seiten:** Startseite mit Leitgrafik `klimageschichte-800k`; `/themen/` + 10 Bereichsseiten (`globale-temperatur`, `waermeinseleffekt-messdaten`, `treibhausgase`, `eiszeiten-milankovic`, `isotopen-kohlenstoffbudget`, `sonnenaktivitaet`, `ozeanwaerme`, `meereis`, `ozonloch-erfolgsgeschichte`, `regional-dach-klima-gletscher`); `/methodik/` (`methoden-datenarten`, 301 von `/themen/methoden-datenarten/`); `/behauptungen/` + 19 Behauptungsseiten (Katalog in `08-architektur.md` Kap. 3); `/quellen/` + 60 Quellenseiten; `/glossar/` (30 Begriffe); `/bald/`; `/impressum/` (Platzhalter `E-029`); `/datenschutz/`; `/404`.
- **Grafiken (16):** `klimageschichte-800k`, `globale-temperatur-ab-1850`, `ozeanwaerme-0-2000m`, `rohdaten-vs-homogenisiert`, `stadt-land-hochgebirge-ch`, `co2-mauna-loa-1958`, `kohlenstoff-fingerabdruck`, `emissionen-laender-perspektiven` (**ohne Pro-Kopf**, `E-034`), `china-strom-mix`, `sonne-vs-temperatur`, `meereis-arktis-antarktis`, `ozon-fckw`, `dach-temperatur`, `schweizer-gletscher` (**WGMS**, `E-033`), `wetter-vs-klima`, `datenarten-vergleich`.
- **Daten:** 40 P3-Datensätze in Grafiken (Liste je Fetcher-Paket in `10-backlog.yaml`, `abdeckung.datensaetze_in_grafiken_40`); davon 3 im Lizenz-Fallback nur mit abgeleiteten Werten (`bafu-thg-inventar-ch`, `iap-cas-ohc-v4-2`, `oulu-cosmic-rays-phi`), 1 ephemer gefiltert (`wgms-fog-2026`), 2 manuell jährlich (`gcb-*`), 7 statisch. Keine NC-Serie in Grafiken (`A-P8-06`).
- **Funktionen:** Inline-Belege `[Text]{cite="…"}` mit Vorschau (`CitationLink`), Quellenseiten mit Aktualitäts-Check (`data/status.json`, `FreshnessBadge`), Datenart-Badges, `DachSwitcher` CH/DE/AT nur für Temperatur und Gletscher (`E-009`), PWA mit eigenem `public/sw.js`, No-JS- und Druck-Fallback (SVG + `<details>`-Tabelle), Text-Linter und Lizenz-Guard in CI, wöchentlicher Daten-Lauf mit Fehler-Issue und 45-Tage-Heartbeat.
- **Optional:** Pagefind-Suche (`WP-045`).

### 2.2 Bewusst nicht im MVP (direkt danach, Phase 2)

- 4 Lösungs-Bereiche mit CH-Fokus (`E-006`), `holozaen-2000-jahre` (`E-024`), Projekt-CSVs für CH-Berichtsdaten (`E-028`), Pro-Kopf-Ansicht (`E-034`), GLAMOS-Grafik nach Freigabe (`E-030`/`E-033`), Earthdata-Datensätze (`E-018`), Umwelt-Startpaket, eigene Domain (`E-016`). Phase 3: `E-014`, `E-015`.

## 3. Meilensteine und Reihenfolge

```
M0 Fundament ──► M1 Pipeline + Leitgrafik ──► M2 erste 3 Seiten ──► M3 PWA/Offline ──► M4 Rest-MVP ──► P9 ──► M5 Phase 2
                                                        └──────── Fetcher M4 (WP-024..029) können ab M1 parallel laufen ───┘
```

| Meilenstein | Pakete | Fertig, wenn … |
| :--- | :--- | :--- |
| **M0** Fundament | `T-01`, `T-02`, `WP-001`–`WP-009` | Astro-Build in CI und live; alle Inhalte importiert; Linter (inkl. `A-P8-07`) und Lizenz-Guard sind harte CI-Prüfungen. |
| **M1** Pipeline + Leitgrafik | `WP-010`–`WP-017` | Daten der Leitgrafik werden geladen (Manifest, SHA-256); **`W-09`-Test grün**; Leitgrafik mit S1–S5 und 6 Presets rendert. |
| **M2** Erste Seiten + Quellensystem | `WP-018`–`WP-021` | `klima-gab-es-schon-immer`, `co2-folgt-temperatur`, `co2-nur-004-prozent` live; alle cites führen auf Quellenseiten; FreshnessBadge aktiv. |
| **M3** PWA/Offline | `WP-022`, `WP-023` | installierbar, offline lesbar, ohne JS vollständig, druckbar; Playwright in CI. |
| **M4** Rest-MVP + Launch | `WP-024`–`WP-046`, `T-03`–`T-06` | Abnahmelauf `WP-043` ohne Fehler; Prüf-Markierung aktiv (`WP-046`); Impressum final; GLAMOS/BLV-Mails verschickt; Seite bekannt gemacht (`E-038`); P9-Paket liegt vor. |
| **M5** Phase 2 | Epics `E2-01`–`E2-09` | Feinschnitt nach P9. |

**Kritischer Pfad:** `T-01` → `WP-003` → `WP-005` → `WP-006` → `WP-007` → `WP-018` → `WP-021` → `WP-022` → … → `WP-043` → `WP-044`. Parallel möglich: `WP-002`, `WP-008`, `WP-010` ff. und alle Fetcher ab `WP-011`; `WP-042` jederzeit.

**Grössenordnung:** 46 Pakete = 10 S, 32 M, 4 L. Bei einer Agent-Sitzung pro Paket und Abnahme durch den Projektinhaber ist der MVP in etwa 46–56 Sitzungen erreichbar (Schätzung, nicht gemessen).

## 4. Einrichtung durch den Projektinhaber

| Schritt | Wann | Was genau | Dauer |
| :--- | :--- | :--- | :--- |
| `T-01` | jetzt (M0) | Cloudflare-Dashboard › Workers › «antischwurb»: Git-Verbindung zu `SeTi100/antischwurb`, Build-Befehl `npm run build`, Deploy `npx wrangler deploy`, Web Analytics aus. GitHub › Settings › Actions › General › Workflow permissions: «Read and write». Danach «Daten aktualisieren» einmal manuell starten. Anleitung: Projektdatei `setup/anleitung-hosting.md`. | 10 min |
| `T-02` | erledigt | `F-29` beantwortet (`E-036`). | – |
| `T-03` | M4 | Neueste GCB-Ausgabe (`E-037`) bei ICOS im Browser herunterladen (Lizenz-Klick, `E-019`) und hochladen. | 10 min |
| `T-04` | M4 | Mails an GLAMOS und BLV aus `WP-042` verschicken (`E-030`). | 10 min |
| `T-05` | Ende M4 | Impressum finalisieren (`E-029`); `[FACHPERSON]` zu Postfach vs. § 18 MStV / § 5 DDG beachten (`07-recht.md` Kap. 6). | 15 min |
| `T-06` | nach `WP-043` | Seite bekannt machen, schon vor P9 (`E-038`). | – |

Zusätzlich je Paket: PR ansehen, Preview-Link prüfen, mergen. Ein Paket gilt erst als erledigt, wenn sein PR gemergt ist.

## 5. Backlog-Übersicht

Details (Eingaben, Ergebnis, Abnahmekriterien) in `research/10-backlog.yaml`.

| ID | Titel | M | Aufwand | Abhängig von |
| :--- | :--- | :--- | :--- | :--- |
| `WP-001` | Recherche-Dateien ins Repo (`E-036`) | M0 | S | – |
| `WP-002` | Linter-Sync A-P8-07 (Gender-Muster, Anrede) | M0 | S | – |
| `WP-003` | Astro-7-Grundgerüst, gleicher Build-Vertrag | M0 | M | T-01 |
| `WP-004` | Workers-Header, Redirect, Limit-Test | M0 | S | WP-003 |
| `WP-005` | Zod-Schemas (inkl. `quellentyp`, A-P8-03) | M0 | M | WP-003 |
| `WP-006` | Import `08-seiten.yaml` → `src/content/` | M0 | M | WP-001, 002, 005 |
| `WP-007` | remark-citations (Build-Abbruch bei falschem cite) | M0 | M | WP-005, 006 |
| `WP-008` | Lizenz-Guard `check_licenses` | M0 | S | WP-006 |
| `WP-009` | `ci.yml` zusammenführen | M0 | S | WP-002, 004, 007, 008 |
| `WP-010` | Pipeline-Rahmen (Register, Manifeste, Speicherklassen, status.json) | M1 | L | WP-008 |
| `WP-011` | Plausibilitäts-Suite | M1 | M | WP-010 |
| `WP-012` | Fetcher CO₂ und Paläoklima | M1 | M | WP-010, 011 |
| `WP-013` | **W-09-Build-Test 1958–1978 ≤ 2 ppm** | M1 | S | WP-012 |
| `WP-014` | Fetcher globale Temperatur (HadCRUT-CI) | M1 | M | WP-010, 011 |
| `WP-015` | ChartIsland, paleo-axis, ECharts, SVG-Vorschau | M1 | L | WP-003, 005 |
| `WP-016` | Leitgrafik `klimageschichte-800k` | M1 | L | WP-013, 014, 015 |
| `WP-017` | Grafiken Temperatur ab 1850, Mauna Loa | M1 | M | WP-015 |
| `WP-018` | Vorlage Behauptungsseite (11 Abschnitte) | M2 | M | WP-006, 007 |
| `WP-019` | CitationLink mit Vorschau | M2 | M | WP-007, 018 |
| `WP-020` | Quellenseiten + FreshnessBadge | M2 | M | WP-010, 018 |
| `WP-021` | Erste 3 Seiten + Startseite live | M2 | M | WP-016, 017, 019, 020 |
| `WP-022` | Service Worker + PWA-Manifest | M3 | M | WP-021 |
| `WP-023` | Playwright: Offline, No-JS, Druck, SW-Update | M3 | M | WP-022 |
| `WP-024` | Fetcher MeteoSchweiz, GHCN | M4 | M | WP-010, 011 |
| `WP-025` | Fetcher DWD, GeoSphere | M4 | M | WP-010, 011 |
| `WP-026` | Fetcher `wgms-fog-2026` ephemer (E-033) | M4 | M | WP-010, 011 |
| `WP-027` | Fetcher Ozean und Eis | M4 | M | WP-010, 011 |
| `WP-028` | Fetcher Sonne und Ozon | M4 | M | WP-010, 011 |
| `WP-029` | Fetcher Kohlenstoff, Strom, Methodik | M4 | M | WP-010, 011 |
| `WP-030` | **GCB-Import (neueste Ausgabe) + Textzahlen-Nachführung (E-019, E-037)** | M4 | M | T-03, WP-010, WP-046 |
| `WP-031` | Grafiken Messnetz und Wetter | M4 | M | WP-015, 024 |
| `WP-032` | Grafiken Ozeanwärme, Meereis | M4 | M | WP-015, 027 |
| `WP-033` | Grafiken Kohlenstoff, Länder (ohne Pro-Kopf), Strom | M4 | M | WP-015, 029, 030 |
| `WP-034` | Grafiken Sonne, Ozon, Datenarten | M4 | M | WP-015, 028, 029 |
| `WP-035` | DachSwitcher + DACH-Temperatur + Gletscher | M4 | L | WP-015, 024, 025, 026 |
| `WP-036` | Behauptungen Paket A (5) | M4 | M | WP-021, 031, 032 |
| `WP-037` | Behauptungen Paket B (5) | M4 | M | WP-021, 030, 032–034 |
| `WP-038` | Behauptungen Paket C (6) | M4 | M | WP-021, 032, 034, 035 |
| `WP-039` | Übersichten, Bereichsseiten, Navigation | M4 | M | WP-036–038 |
| `WP-040` | Glossar, Bald verfügbar (geteilt nach `E-042`) | M2 | S | WP-018, 049 |
| `WP-051` | Methodik «So arbeiten wir» | M4 | M | WP-018, 034, 036 |
| `WP-041` | Impressum (Platzhalter), Datenschutz | M4 | S | WP-018 |
| `WP-042` | Mail-Entwürfe GLAMOS, BLV | M4 | S | – |
| `WP-043` | MVP-Abnahmelauf | M4 | M | WP-023, 039–041 |
| `WP-044` | **P9-Übergabepaket (54 Sätze aus Kap. 8.3)** | M4 | S | WP-043 |
| `WP-045` | Pagefind-Suche (optional) | M4 | S | WP-039 |
| `WP-046` | **Prüf-Markierung bei neuen Daten (E-039)** | M4 | M | WP-007, 010, 020 |
| `WP-047` | Inhalts-Korrekturen vor dem Seitenbau (`E-042`) | M2 | M | WP-048 |
| `WP-048` | Linter für alle öffentlichen Texte | M2 | S | – |
| `WP-049` | Live-Verlinkung, ID→Pfad, Weiterleitungen, Linkcheck | M2 | M | – |
| `WP-050` | Auffindbarkeit (Sitemap, robots, Beschreibungen) | M4 | S | WP-049 |

## 6. Wie ein Agent ein Paket abarbeitet

Prompt-Vorlage für jede Bau-Sitzung (in V6 des Prompt-Sets aufnehmen):

```
Du arbeitest im Repo SeTi100/antischwurb an Arbeitspaket <WP-ID> aus research/10-backlog.yaml.
Lies zuerst: das Paket, alle dort genannten Eingaben, research/00-entscheidungen.md.
Halte Block A + Block B (V5) ein. Pfade nach A-P10-01.
Erledige nur dieses Paket, auf einem eigenen Branch, mit PR.
Der PR listet jedes Abnahmekriterium mit Nachweis (Testname, Screenshot, Ausgabe).
Was du nicht prüfen kannst: [UNGEPRÜFT] im PR und in research/00-status.md.
Neue Fragen an den Projektinhaber: in research/00-offene-fragen.md, nicht raten.
```

## 7. Laufender Betrieb

| ID | Aufgabe | Regel |
| :--- | :--- | :--- |
| `B-01` | Daten-Lauf | wöchentlich montags 04:17 UTC + manuell; Commit nur bei geprüften Änderungen (A-P10-04) |
| – | 60-Tage-Regel | Heartbeat-Commit auf `data/status.json`, wenn der letzte Commit ≥ 45 Tage alt ist (schon im Repo) |
| `B-02` | Fehler | Issue `daten-fehler`; alte geprüfte Daten bleiben live; Bearbeitung durch eine Agent-Sitzung mit dem Issue-Text |
| `B-03` | GCB-Jahresimport | Ende November `T-03` + `WP-030` wiederholen, neueste Ausgabe (`E-019`, `E-037`) |
| `B-04` | CH-Projekt-CSVs | ab Phase 2 jährlich prüfen (`E-028`) |
| `B-05` | Neue Behauptung | P2 → P3 → P8-Entwurf → Import → Linter → P9 |
| `B-06` | Prüf-Markierungen | Issue `pruefbedarf` (`WP-046`) innert zwei Wochen abarbeiten: Satz bestätigen oder anpassen; jährlich P9 für die Top-15-Seiten |
| `B-07` | Abhängigkeiten | vierteljährlich, nur mit grüner CI und Playwright |

## 8. Risiken und Gegenmassnahmen

| Risiko | Wahrscheinlichkeit | Folge | Gegenmassnahme |
| :--- | :--- | :--- | :--- |
| Upstream ändert URL oder Format (z. B. Dateiname mit Datum) | hoch | Fetcher bricht | Discovery-Regeln (06 Kap. 6.3), Fehler-Issue, alte Daten bleiben live, FreshnessBadge `fehler` |
| `W-09`: Komposit enthält kein Law Dome oder weicht > 2 ppm ab | mittel | Bruch in der Leitgrafik | `WP-013` ist harter Test; Fallback separate Law-Dome-Datei |
| Astro-/ECharts-Version anders als in 06 oder `customValues` fehlt | mittel | Mehraufwand `WP-003`/`WP-015` | Versionen beim Pinnen prüfen; markLine-Fallback |
| Cloudflare-Build scheitert an `npm ci` oder Node-Version | mittel | keine Veröffentlichung | `.node-version` pinnen, `package-lock.json` committen, Preview je PR |
| GitHub pausiert den Zeitplan | niedrig | Daten veralten | 45-Tage-Heartbeat (schon aktiv), Warnung ab 35 Tagen |
| Textzahlen veralten (GCB, Mauna Loa, GLAMOS) | hoch | falsche Aussagen | Prüf-Markierung `WP-046` (`E-039`); dynamische Zitatstellen; `B-03`; P9-Prüfliste |
| Lizenz falsch eingeordnet | niedrig | Rechtsrisiko | Lizenz-Guard `WP-008`; Fallback bis schriftliche Freigabe (`E-030`) |
| NC-Abgrenzung bei späteren Spenden/Sponsoring | niedrig | NC-Daten nicht mehr nutzbar | Vor jeder Monetarisierung neue Prüfung `[FACHPERSON]` (07 Kap. 1) |
| Impressum: Postfach reicht für DE § 18 MStV nicht | mittel | Abmahnrisiko DE | `T-05` mit `[FACHPERSON]`-Hinweis; Platzhalter-Warnung im Build |
| DSGVO-Vertreter (Art. 27) doch nötig | niedrig | Nachrüstung | `[FACHPERSON]` (07 Kap. 2) vor Launch klären, falls DE/AT gezielt beworben werden |
| Spätere eigene Domain | – | Nameserver-Umzug | Cloudflare-Nameserver (`E-016`); Seite bleibt statisch, Wechsel in Minuten |
| Seite ist vor P9 öffentlich (`E-038`) | mittel | einzelne Fehler sichtbar | Abnahmelauf `WP-043`; P9 direkt danach; Korrekturen sind jederzeit möglich |
| Agent-Sitzung macht zu viel auf einmal | mittel | schwer prüfbare PRs | ein Paket = ein PR; Abnahmekriterien im PR abhaken |

## 9. Fragen an den Projektinhaber

Alle drei P10-Fragen am `2026-11-28` entschieden: `F-29` → `E-036` (ganzer Ordner `research/` ins Repo), `F-30` → `E-037` (neueste GCB-Ausgabe), `F-31` → `E-038` (vor P9 bekannt machen). Neue Vorgabe `E-039`: Bei neuen Daten werden die evtl. neu zu prüfenden Aussagen markiert (`WP-046`). Keine Frage offen.

## 10. Abnahme P10 (Selbstprüfung)

- Jedes Paket in `10-backlog.yaml` hat mindestens ein prüfbares Abnahmekriterium (Zahl, Test, Befehl oder Screenshot).
- Die MVP-Definition ist vollständig abgedeckt: Tabelle `abdeckung` in `10-backlog.yaml` ordnet jede Seite, jede der 16 Grafiken, jeden der 40 Datensätze und jede Funktion einem Paket zu.
- Alle Übergabepunkte aus `00-status.md` (P6 an P10, P8 an P10) sind einem Paket zugeordnet (`abdeckung.pflichtpunkte_uebergabe`).
