# `research/08-architektur.md` – Inhalts-Architektur «antischwurb» (P8, Runde 4)

**Stand:** `2026-11-28` · **Maschinenlesbar:** `research/08-seiten.yaml` · **Schreibweise:** de-CH (E-025), neutral (E-026), ohne Gender-Sonderzeichen (E-027) · **Belegsyntax:** `[Text]{cite="quelle_id#zitat_id"}`

## 0. Kurzfassung

- **Seitenbaum:** Startseite mit 800k-Leitgrafik, 10 MVP-Bereichsseiten, Methodik «So arbeiten wir», 19 Behauptungsseiten, Quellenverzeichnis mit 60 Quellenseiten, Glossar (30 Begriffe), Phase-2-Vorschau `/bald/`, Impressum, Datenschutz.
- **Behauptungsseiten:** alle 19 MVP-Behauptungen vollständig nach der 11-Abschnitte-Vorlage (05-kommunikation.yaml) ausformuliert, 148 Belegstellen, jede mit definierter Zitatstelle. Alle Vertrauensstufen `HOCH` (`sonne-ist-schuld` von MITTEL hochgestuft nach P3).
- **Grafiken:** 16 Spezifikationen mit exakten P3-IDs, Datenart-Badges, P7-Status je Datensatz, Okabe-Ito-Farben, Linienstilen, Presets, Tooltip-Pflichtfeldern, «Was man hier leicht falsch versteht» und No-JS-Fallback.
- **Linter (eigener Lauf, Regeln aus 05-kommunikation.yaml + E-025–E-027):** 0 Fehler, 0 Warnungen. Geprüft: Wortgrenzen je Abschnitt und gesamt 400–650, Satzlänge ≤ 25, kein ß, keine „…“, keine :innen/*innen/_innen//innen/Binnen-I, keine Sperrwörter, keine Anrede (auch kein «Sie»/«Ihr» am Satzanfang), alle cite-Links auflösbar, Fehlschluss mit ≥ 2 Quellen, H1 6–12 Wörter ohne Fragezeichen.
- **Für P9:** 54 Sätze mit Zahlen ohne eigenes cite (meist aus P2 übernommen) als Prüfliste in Kap. 8.3.

## 1. Seitenstruktur und Navigation

### 1.1 URL-Struktur (Astro, statisch)

| Pfad | Datei | Typ | Hinweis |
| :--- | :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | startseite |  |
| `/themen/` | `src/pages/themen/index.astro` | bereichsuebersicht |  |
| `/themen/<bereich_id>/` | `src/pages/themen/[bereich].astro` | bereich |  |
| `/behauptungen/` | `src/pages/behauptungen/index.astro` | behauptungsliste |  |
| `/behauptungen/<slug>/` | `src/pages/behauptungen/[slug].astro` | behauptung |  |
| `/methodik/` | `src/pages/methodik.astro` | methodik | Inhalt des Bereichs methoden-datenarten; /themen/methoden-datenarten/ leitet per 301 (Workers-Redirect) hierher |
| `/quellen/` | `src/pages/quellen/index.astro` | quellenverzeichnis |  |
| `/quellen/<id>/` | `src/pages/quellen/[id].astro` | quelle |  |
| `/glossar/` | `src/pages/glossar.astro` | glossar |  |
| `/bald/` | `src/pages/bald.astro` | phase2_vorschau |  |
| `/impressum/` | `src/pages/impressum.astro` | impressum |  |
| `/datenschutz/` | `src/pages/datenschutz.astro` | datenschutz |  |
| `/404` | `src/pages/404.astro` | fehler |  |

### 1.2 Navigation

- **Hauptnavigation:** Themen (`/themen/`) · Behauptungen (`/behauptungen/`) · So arbeiten wir (`/methodik/`) · Quellen (`/quellen/`) · Glossar (`/glossar/`)
- **Fussnavigation:** Impressum (`/impressum/`) · Datenschutz (`/datenschutz/`) · Lizenzen (`/methodik/#lizenzen`) · Bald verfügbar (`/bald/`)
- **Breadcrumb:** Start › Themen › <Bereich> › <Behauptung> · **Suche:** Pagefind (statischer Index, kein Fremddienst) – Phase 1 optional, sonst Filter auf /behauptungen/ · **Sprache:** de-CH (lang-Attribut)

### 1.3 Startseite `/`

**H1:** Was Messdaten über Klima und Umwelt zeigen

Diese Seite prüft verbreitete Behauptungen zu Klima und Umwelt an echten Daten. Jede Antwort beginnt mit dem, was an einer Behauptung stimmt. Danach zeigen Messungen und Quellen, wo der Fehlschluss liegt. Alle Zahlen sind verlinkt und lassen sich nachprüfen.

- **Leitgrafik:** `klimageschichte-800k` (Preset `800k-gestreckt`). Bildunterschrift: CO₂ und Temperatur über 800 000 Jahre. [Über diesen Zeitraum schwankte CO₂ zwischen etwa 170 und 300 ppm](/quellen/epica-bereiter-800kyr-co2/#bereich-800k). [Im Oktober 2026 lag der Monatswert bei 426,69 ppm](/quellen/noaa-gml-co2-mlo/#mlo-2026-10).
- **Block «Häufige Behauptungen»** (`einstieg-behauptungen`):  Auswahl: `klima-gab-es-schon-immer`, `deutschland-nur-zwei-prozent`, `sonne-ist-schuld`, `klima-daten-manipuliert`, `co2-nur-004-prozent`, `dach-erwaermt-sich-kaum`.
- **Block «Themen»** (`themen`): 10 MVP-Bereiche als Kacheln mit Name, Kernfrage und Anzahl Behauptungen
- **Block «So arbeiten wir»** (`so-arbeiten-wir`): Jede Grafik zeigt, ob ihre Daten aus einer Messung, einer Rekonstruktion, einer Reanalyse oder einem Modell stammen. → `/methodik/`
- **Block «Schweiz, Deutschland, Österreich»** (`schweiz`): Temperatur und Gletscher lassen sich für alle drei Länder umschalten. → `/themen/regional-dach-klima-gletscher/`
- **Block «Bald verfügbar»** (`bald`): Erneuerbare Energien, Elektroautos, Wärmepumpen und Kosten des Klimaschutzes. → `/bald/`
- **Aktualität:** FreshnessBadge der Leitgrafik (Stand der Mauna-Loa-Reihe)

### 1.4 Bereichsseiten `/themen/<bereich_id>/` (10 MVP-Bereiche)

Aufbau je Bereich: H1 (Name) · Kernfrage · Intro (2–3 Sätze) · Hauptgrafik · Liste der primären Behauptungen · «Auch relevant» (sekundäre Verknüpfungen) · Quellenliste. `methoden-datenarten` erscheint als `/methodik/`.

| Bereich | Titel | Kernfrage | Hauptgrafik | Primäre Behauptungen | Sekundär verknüpft |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `globale-temperatur` | Globale Oberflächentemperatur | Wie stark hat sich die Erde seit 1850 erwärmt? | `globale-temperatur-ab-1850` | `klima-es-wird-kaelter-wetter`, `klima-erwaermungspause` | `klima-waermeinseleffekt`, `klima-daten-manipuliert`, `klima-gab-es-schon-immer`, `ozeane-kuehlen-ab`, `dach-erwaermt-sich-kaum`, `wettervorhersage-keine-woche` |
| `waermeinseleffekt-messdaten` | Wärmeinseln, Messstationen und Korrekturen | Lassen sich die Temperaturreihen durch Städte oder Korrekturen erklären? | `rohdaten-vs-homogenisiert` | `klima-waermeinseleffekt`, `klima-daten-manipuliert` | – |
| `treibhausgase` | Treibhausgase | Wie viel CO₂ ist in der Luft, und warum wirkt es? | `co2-mauna-loa-1958` | `co2-nur-004-prozent` | `co2-folgt-temperatur`, `co2-mensch-anteil-winzig` |
| `eiszeiten-milankovic` | Eiszeiten und Eisbohrkerne | Was zeigen 800 000 Jahre Klimageschichte? | `klimageschichte-800k` | `klima-gab-es-schon-immer`, `co2-folgt-temperatur` | – |
| `isotopen-kohlenstoffbudget` | Herkunft des CO₂ und Emissionen der Länder | Woher stammt das zusätzliche CO₂, und wer stösst wie viel aus? | `kohlenstoff-fingerabdruck` | `co2-mensch-anteil-winzig`, `deutschland-nur-zwei-prozent`, `china-baut-kohlekraftwerke` | `co2-folgt-temperatur` |
| `sonnenaktivitaet` | Sonne und kosmische Strahlung | Kann die Sonne die Erwärmung erklären? | `sonne-vs-temperatur` | `sonne-ist-schuld` | – |
| `ozeanwaerme` | Ozeanwärme | Wie viel Wärme nehmen die Meere auf? | `ozeanwaerme-0-2000m` | `ozeane-kuehlen-ab` | `klima-erwaermungspause` |
| `meereis` | Meereis in Arktis und Antarktis | Wie entwickelt sich das Eis an den Polen? | `meereis-arktis-antarktis` | `klima-antarktis-eis-waechst`, `eisbaeren-nehmen-zu` | – |
| `ozonloch-erfolgsgeschichte` | Ozonloch und Montreal-Protokoll | Hat das FCKW-Verbot gewirkt? | `ozon-fckw` | `ozonloch-war-panikmache`, `ozonloch-schrumpft-nicht-verbot-nutzlos` | – |
| `regional-dach-klima-gletscher` | Schweiz, Deutschland, Österreich: Temperatur und Gletscher | Wie stark erwärmt sich der Alpenraum? | `dach-temperatur` + `schweizer-gletscher` | `alpengletscher-waren-frueher-schon-klein`, `dach-erwaermt-sich-kaum` | `klima-es-wird-kaelter-wetter` |

- Pflichtlink `isotopen-kohlenstoffbudget` → Länderperspektive «Nur 2 %»: `/behauptungen/nur-zwei-prozent/#laenderperspektive` (Anker auf Ansicht `jahresanteil` der Grafik `emissionen-laender-perspektiven`).
- DachSwitcher nur auf `regional-dach-klima-gletscher` und den beiden zugehörigen Behauptungsseiten (E-009).

## 2. Vorlage der Behauptungsseiten

Feste Reihenfolge nach `05-kommunikation.yaml` (seiten_vorlage_widerlegung). Felder in `src/content/behauptungen/<slug>.md` (Frontmatter nach 06-technik Kap. 10):

| Nr. | Abschnitt (UI) | Feld in 08-seiten.yaml | Vorgabe | Komponente |
| :--- | :--- | :--- | :--- | :--- |
| 1 | H1 (Fakt) | titel_h1 | 6–12 Wörter, keine Frage, kein Mythos | – |
| 2 | Häufige Behauptung (Kasten) | haeufige_behauptung | 8–25 Wörter, «…», markierter Kasten | MythBox |
| 3 | Kurzantwort | antwort_ein_satz | 18–38 Wörter, ≥ 1 cite | CitationLink |
| 4 | Hauptgrafik | abschnitte.hauptgrafik | datenart, fehlerband_vorhanden, quelle_ids | ChartIsland + DatenartBadge + FreshnessBadge |
| 5 | Was daran stimmt | was_stimmt | 35–75 Wörter | – |
| 6 | Wo der Fehlschluss liegt | fehlschluss.{typ,label,erklaerung} | 85–160 Wörter, ≥ 2 verschiedene Quellen | FallacyLabel |
| 7 | Was wir sicher wissen – und was unsicher bleibt | abschnitte.unsicherheit | 45–95 Wörter, Gesichertes zuerst | – |
| 8 | Was man hier leicht falsch versteht | abschnitte.grafik_missverstaendnisse | 2–3 Punkte, 55–110 Wörter | – |
| 9 | Häufige Nachfragen | gegen_gegenargumente[] | 2–3 Einträge, je ca. 35–60 Wörter | <details> |
| 10 | Fakten-Fazit (ohne Label) | abschnitte.fakten_fazit | 18–40 Wörter | – |
| 11 | Quellen und Rohdaten | quellen_ids | ≥ 2 Einträge, Link auf /quellen/<id>/ | SourceList |

Gesamtlänge 400–650 Wörter, Satzlänge Ø ≤ 15 / max. 25. Jede Seite beginnt inhaltlich mit dem, was stimmt (Abschnitt 5 steht vor dem Fehlschluss; die H1 nennt den Fakt).

## 3. Katalog der 19 MVP-Behauptungsseiten

| ID | Pfad | Bereich | H1 | Grafik | Wörter | Ø Satz | cites | Vertrauen |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `klima-es-wird-kaelter-wetter` | `/behauptungen/es-wird-kaelter/` | `globale-temperatur` | Kalte Tage sind Wetter, die Erde erwärmt sich trotzdem | `wetter-vs-klima`, `globale-temperatur-ab-1850` | 453 | 9.2 | 8 | HOCH |
| `klima-erwaermungspause` | `/behauptungen/erwaermungspause/` | `globale-temperatur` | Die Erwärmung geht weiter, kurze Zeiträume täuschen | `globale-temperatur-ab-1850`, `ozeanwaerme-0-2000m` | 413 | 9.3 | 6 | HOCH |
| `klima-waermeinseleffekt` | `/behauptungen/waermeinseleffekt/` | `waermeinseleffekt-messdaten` | Auch fern von Städten steigt die Temperatur | `stadt-land-hochgebirge-ch` | 439 | 9.1 | 8 | HOCH |
| `klima-daten-manipuliert` | `/behauptungen/daten-manipuliert/` | `waermeinseleffekt-messdaten` | Korrigierte und unbearbeitete Messdaten zeigen dieselbe Erwärmung | `rohdaten-vs-homogenisiert` | 430 | 8.3 | 8 | HOCH |
| `co2-nur-004-prozent` | `/behauptungen/co2-nur-004-prozent/` | `treibhausgase` | Wenig CO₂ in der Luft hält trotzdem viel Wärme zurück | `co2-mauna-loa-1958` | 413 | 9.8 | 6 | HOCH |
| `klima-gab-es-schon-immer` | `/behauptungen/klimawandel-gab-es-schon-immer/` | `eiszeiten-milankovic` | Die heutige Erwärmung ist schneller als frühere globale Klimawechsel | `klimageschichte-800k` | 415 | 9.8 | 8 | HOCH |
| `co2-folgt-temperatur` | `/behauptungen/co2-folgt-temperatur/` | `eiszeiten-milankovic` | CO₂ verstärkte die Erwärmung am Ende der Eiszeiten | `klimageschichte-800k` | 432 | 9.3 | 7 | HOCH |
| `co2-mensch-anteil-winzig` | `/behauptungen/co2-mensch-anteil-winzig/` | `isotopen-kohlenstoffbudget` | Der Mensch verursacht den gesamten Anstieg des CO₂ | `kohlenstoff-fingerabdruck` | 454 | 9.6 | 9 | HOCH |
| `deutschland-nur-zwei-prozent` | `/behauptungen/nur-zwei-prozent/` | `isotopen-kohlenstoffbudget` | Viele kleine Länder verursachen zusammen einen grossen Teil | `emissionen-laender-perspektiven` | 452 | 10.1 | 8 | HOCH |
| `china-baut-kohlekraftwerke` | `/behauptungen/china-baut-kohlekraftwerke/` | `isotopen-kohlenstoffbudget` | China baut Kohle und zugleich am meisten Sonnen- und Windstrom | `china-strom-mix`, `emissionen-laender-perspektiven` | 436 | 9.7 | 8 | HOCH |
| `sonne-ist-schuld` | `/behauptungen/sonne-ist-schuld/` | `sonnenaktivitaet` | Die Sonne strahlt seit Jahrzehnten nicht stärker | `sonne-vs-temperatur` | 446 | 9.1 | 7 | HOCH |
| `ozeane-kuehlen-ab` | `/behauptungen/ozeane-kuehlen-ab/` | `ozeanwaerme` | Die Ozeane speichern immer mehr Wärme | `ozeanwaerme-0-2000m` | 435 | 9.6 | 8 | HOCH |
| `klima-antarktis-eis-waechst` | `/behauptungen/antarktis-eis-waechst/` | `meereis` | Die Antarktis verliert an Land seit Jahrzehnten Eis | `meereis-arktis-antarktis` | 436 | 9.0 | 8 | HOCH |
| `eisbaeren-nehmen-zu` | `/behauptungen/eisbaeren-nehmen-zu/` | `meereis` | Schwindendes Meereis gefährdet die Zukunft der Eisbären | `meereis-arktis-antarktis` | 432 | 9 | 8 | HOCH |
| `ozonloch-war-panikmache` | `/behauptungen/ozonloch-war-panikmache/` | `ozonloch-erfolgsgeschichte` | Das FCKW-Verbot hat die Ozonschicht nachweislich geschützt | `ozon-fckw` | 438 | 10.0 | 9 | HOCH |
| `ozonloch-schrumpft-nicht-verbot-nutzlos` | `/behauptungen/ozonloch-schrumpft-nicht/` | `ozonloch-erfolgsgeschichte` | Die Ozonschicht erholt sich langsam, aber messbar | `ozon-fckw` | 431 | 9.7 | 10 | HOCH |
| `alpengletscher-waren-frueher-schon-klein` | `/behauptungen/alpengletscher-frueher-klein/` | `regional-dach-klima-gletscher` | Schweizer Gletscher verlieren heute in wenigen Jahren enorm viel Eis | `schweizer-gletscher` | 442 | 10.2 | 9 | HOCH |
| `dach-erwaermt-sich-kaum` | `/behauptungen/dach-erwaermt-sich-kaum/` | `regional-dach-klima-gletscher` | Die Schweiz erwärmt sich stärker als der weltweite Durchschnitt | `dach-temperatur` | 420 | 10.6 | 7 | HOCH |
| `wettervorhersage-keine-woche` | `/behauptungen/wettervorhersage-keine-woche/` | `methoden-datenarten` | Klimaforschung berechnet Durchschnitte, nicht das Wetter eines Tages | `wetter-vs-klima`, `datenarten-vergleich` | 445 | 8.9 | 6 | HOCH |

18 Behauptungen in den 10 MVP-Bereichen plus `wettervorhersage-keine-woche` auf der Methodik-Begleitseite ergeben 19 Seiten. Der Volltext aller Seiten steht in **Anhang A**.

## 4. Grafikspezifikationen

Gemeinsame Regeln: Okabe-Ito-Palette (Blue `#0072B2`, Vermillion `#D55E00`, Bluish Green `#009E73`, Reddish Purple `#CC79A7`; Orange `#E69F00` und Sky Blue `#56B4E9` nur als konturierte Fläche; Bänder Grau `#999999` mit 20–30 % Deckkraft), jede Serie zusätzlich mit Linienstil bzw. ECharts-`decal`. Kontinuierlich nur viridis/cividis. Temperatur-Baseline `1850–1900 = 0,0 °C` (Re-Basing in `process_data.py`). `lttb_erlaubt: false` für alle Bänder und Übergangszonen. Pflicht-Tooltip: Jahr, Wert ± Unsicherheit, Datenart, Auflösung, Änderungsrate. No-JS: SVG + `<details>`-Tabelle.

| ID | Titel | Seiten | Datenarten | P3-IDs (P7-Status) | Achse / Presets |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `klimageschichte-800k` | CO₂ und Temperatur: 800 000 Jahre bis heute | `startseite`, `klima-gab-es-schon-immer`, `co2-folgt-temperatur`, `eiszeiten-milankovic` | proxy-rekonstruktion, messung | `epica-bereiter-800kyr-co2` statisch; `epica-jouzel-800kyr-temp` statisch; `hadcrut-5-2-0-0`; `kaufman-temp12k-2020` statisch; `nasa-gistemp-v4`; `noaa-globaltemp-v6`; `noaa-gml-co2-mlo`; `pages2k-neukom-2019` statisch | zeit_gemischt: 800k-gestreckt, 800k-linear, 12k-linear, 2k-linear, 1850-linear, deglaziation |
| `globale-temperatur-ab-1850` | Globale Temperatur seit 1850 | `klima-erwaermungspause`, `klima-es-wird-kaelter-wetter`, `globale-temperatur` | messung | `hadcrut-5-2-0-0`; `nasa-gistemp-v4`; `noaa-globaltemp-v6`; `noaa-star-msu-v5-tlt` | zeit_linear: 1850-linear, 1970-linear |
| `ozeanwaerme-0-2000m` | Wärmeinhalt der Ozeane 0–2000 m | `ozeane-kuehlen-ab`, `klima-erwaermungspause`, `ozeanwaerme` | messung | `iap-cas-ohc-v4-2` **Fallback**; `noaa-ncei-ohc` | zeit_linear: 1955-linear, 2005-linear |
| `rohdaten-vs-homogenisiert` | Rohdaten und korrigierte Daten im Vergleich | `klima-daten-manipuliert`, `waermeinseleffekt-messdaten` | messung | `meteoschweiz-ogd-nbcn`; `noaa-ghcnm-v4-qcu-qcf`; `noaa-ncei-ohc` | zeit_linear: 1880-linear, 1950-linear |
| `stadt-land-hochgebirge-ch` | Stadt, Land und Berg: alle werden wärmer | `klima-waermeinseleffekt`, `waermeinseleffekt-messdaten` | messung | `hadcrut-5-2-0-0`; `meteoschweiz-ogd-nbcn`; `noaa-star-msu-v5-tlt` | zeit_linear: 1864-linear, 1979-linear |
| `co2-mauna-loa-1958` | CO₂-Gehalt der Luft seit 1958 | `co2-nur-004-prozent`, `treibhausgase` | messung | `noaa-aggi`; `noaa-gml-co2-mlo`; `scripps-co2-mlo` | zeit_linear: 1958-linear, 2000-linear |
| `kohlenstoff-fingerabdruck` | Der Fingerabdruck des zusätzlichen CO₂ | `co2-mensch-anteil-winzig`, `isotopen-kohlenstoffbudget` | messung | `gcb-2025-global-budget` manuell_jaehrlich; `noaa-gml-co2-mlo`; `noaa-sil-d13c-mlo` statisch; `scripps-o2-mlo` | zeit_linear: 1958-linear, 1990-linear |
| `emissionen-laender-perspektiven` | Emissionen eines Landes: vier Blickwinkel | `deutschland-nur-zwei-prozent`, `china-baut-kohlekraftwerke`, `isotopen-kohlenstoffbudget` | messung, modell | `bafu-thg-inventar-ch` **Fallback**; `bfs-bafu-thg-fussabdruck-ch`; `gcb-2025-national-fossil` manuell_jaehrlich | zeit_linear: 1990-linear |
| `china-strom-mix` | Strom in China und Indien: Kohle, Sonne, Wind | `china-baut-kohlekraftwerke` | messung | `ember-yearly-electricity` | zeit_linear: 2000-linear |
| `sonne-vs-temperatur` | Sonnenstrahlung und Erdtemperatur seit 1950 | `sonne-ist-schuld`, `sonnenaktivitaet` | messung | `hadcrut-5-2-0-0`; `nasa-lasp-tsis1-tsi`; `noaa-ncei-tsi-cdr-v03`; `noaa-star-msu-v5-tlt`; `oulu-cosmic-rays-phi` **Fallback**; `pmod-tsi-zenodo-composite` | zeit_linear: 1950-linear, 1978-linear |
| `meereis-arktis-antarktis` | Meereis und Landeis an beiden Polen | `klima-antarktis-eis-waechst`, `eisbaeren-nehmen-zu`, `meereis` | messung | `eumetsat-osisaf-sea-ice-v3`; `gfz-gravis-ice-sheets`; `imbie-ice-sheets`; `nsidc-sea-ice-index-v4` | zeit_linear: 1979-linear |
| `ozon-fckw` | FCKW in der Luft und das Ozonloch | `ozonloch-war-panikmache`, `ozonloch-schrumpft-nicht-verbot-nutzlos`, `ozonloch-erfolgsgeschichte` | messung | `agage-12box-halocarbons`; `nasa-ozone-watch`; `noaa-hats-cfc`; `noaa-odgi` | zeit_linear: 1979-linear |
| `dach-temperatur` | Temperatur in der Schweiz, Deutschland und Österreich | `dach-erwaermt-sich-kaum`, `regional-dach-klima-gletscher`, `klima-es-wird-kaelter-wetter` | messung | `dwd-regional-averages-de`; `geosphere-histalp-at`; `geosphere-spartacus-v3`; `hadcrut-5-2-0-0`; `meteoschweiz-ogd-nbcn` | zeit_linear: 1850-linear, 1961-linear |
| `schweizer-gletscher` | Gletscher der Alpen verlieren Eis | `alpengletscher-waren-frueher-schon-klein`, `regional-dach-klima-gletscher`, `klima-waermeinseleffekt` | messung | `wgms-fog-2026` ephemer | zeit_linear: 1914-linear, 2000-linear |
| `wetter-vs-klima` | Wetter schwankt, das Klima zeigt den Durchschnitt | `klima-es-wird-kaelter-wetter`, `wettervorhersage-keine-woche`, `methoden-datenarten` | messung | `meteoschweiz-ogd-nbcn` | zeit_linear: 1864-linear, 1991-linear |
| `datenarten-vergleich` | Vier Datenarten: Messung, Rekonstruktion, Reanalyse, Modell | `methoden-datenarten` | messung, proxy-rekonstruktion, reanalyse, modell | `era5-climate-pulse`; `hadcrut-5-2-0-0`; `hausfather-oldmodels-2020` statisch; `pages2k-neukom-2019` statisch | zeit_linear: 1850-linear, 1940-linear, 1000-linear |

### 4.1 Leitgrafik `klimageschichte-800k` (E-023, E-024, E-031, W-09)

**CO₂ und Temperatur: 800 000 Jahre bis heute** – Drei gekoppelte Ansichten mit gemeinsamer Zeitachse; Temperatur relativ zu 1850–1900

- **Panel A-co2** – CO₂-Gehalt der Luft (ppm)
  - `epica-bereiter-800kyr-co2` – Antarktische Eisbohrkerne (Rekonstruktion) · `#CC79A7` solid · Band: ja · lttb: false · quelle_datei: antarctica2015co2composite-noaa.txt (NOAA-Studie 17975, Komposit inkl. jüngstem Abschnitt bis 2001 CE); band_spalte: 1σ der Komposit-Spalte, im Chart als ±2σ-Band (≈95 %)
  - `noaa-gml-co2-mlo` – Luftmessung Mauna Loa (Messung) · `#0072B2` solid · Band: nein · lttb: true · zweischichtig: Monatswerte opacity 0.35 + Jahresmittel
- **Panel B-global** – Globale Temperatur (°C gegenüber 1850–1900)
  - `kaufman-temp12k-2020` – Holozän-Synthese 12 000 Jahre (Rekonstruktion) · `#CC79A7` dashed · Band: ja · lttb: false · nur_segment: S2 (kompakt); hinweis: Holozän-Conundrum: Band zeigt die Spannweite zwischen Proxy-Synthesen mit Maximum vor rund 6 500 Jahren und sanfteren Verfahren (E-024).
  - `pages2k-neukom-2019` – 2 000 Jahre, Multi-Proxy-Ensemble (Rekonstruktion) · `#CC79A7` solid · Band: ja · lttb: false · ab: 1
  - `hadcrut-5-2-0-0` – HadCRUT5 mit 95-%-Bereich (Messung) · `#0072B2` solid · Band: ja · lttb: false · zweischichtig: Einzeljahre opacity 0.35 + 10-Jahres-Mittel
  - `nasa-gistemp-v4` – GISTEMP v4 (Messung) · `#D55E00` dashed · Band: nein · lttb: true · hinweis: ohne eigenes Band im MVP; Ensemble nasa-gistemp-v4-ensemble (12,46 GB) wird nicht gespiegelt
  - `noaa-globaltemp-v6` – NOAAGlobalTemp v6 (Messung) · `#009E73` dotted · Band: nein · lttb: true
  - *leer_in_s1_hinweis:* Für diese Zeit gibt es keine globale Rekonstruktion in Jahresauflösung. Die Antarktis-Ansicht darunter zeigt die Eiszeitzyklen.
  - *rohdaten_hinweis:* HadCRUT5, GISTEMP und NOAAGlobalTemp teilen die Rohdaten GHCN/ICOADS; sie sind keine unabhängigen Messsysteme.
- **Panel C-antarktis** – Temperatur der Antarktis (°C, eigene Achse) (eigene Y-Achse)
  - `epica-jouzel-800kyr-temp` – EPICA Dome C, Deuterium (Rekonstruktion) · `#CC79A7` solid · Band: nein · lttb: true · nur_segment: S1–S3; hinweis: Baseline der Quelle: Mittel der letzten 1000 Jahre; nicht auf 1850–1900 umrechnen, sondern Achse beschriften
  - *pflichthinweis:* Die Antarktis reagiert etwa doppelt so stark wie das globale Mittel. Diese Kurve darf nicht mit der globalen Temperatur verglichen werden.

**Zeitachse `zeit_gemischt` (S1–S5):**

| Segment | t von | t bis | u | Label |
| :--- | :--- | :--- | :--- | :--- |
| S1 | -798050 | -18050 | 0–35 | 800 000 bis 20 000 Jahre vor heute |
| S2 | -18050 | 1000 | 35–55 | 20 000 Jahre vor heute bis 1000 |
| S3 | 1000 | 1850 | 55–72 | 1000 bis 1850 |
| S4 | 1850 | 1958 | 72–84 | 1850 bis 1958 |
| S5 | 1958 | maxYear | 84–100 | 1958 bis heute |

Presets: `800k-gestreckt` «800 000 Jahre (Übersicht, S1–S5)»; `800k-linear` «800 000 Jahre (streng linear)» (Ehrlichkeitscheck: zeigt die reale senkrechte Flanke rechts); `12k-linear` «12 000 Jahre (linear)»; `2k-linear` «2 000 Jahre (linear)»; `1850-linear` «Ab 1850 (linear)»; `deglaziation` «Ende der Eiszeit (20 000–10 000 Jahre vor heute, linear)» (zeigt Reihenfolge CO₂-Anstieg und globale Erwärmung). Massstabswechsel als gestrichelte `markLine` bei u = 35, 55, 72, 84.

Überlappungen: Überlappung & Eichkontrolle CO₂ (1958–1978) (1958–1978, Panel A-co2) – Test: |Komposit − Mauna Loa| ≤ 2 ppm im Fenster, sonst Build-Warnung (W-09); Überlappung & Eichkontrolle Temperatur (1850–2000) (1850–2000, Panel B-global)

**W-09 gelöst:** Der Fetcher lädt die Komposit-Datei `antarctica2015co2composite-noaa.txt` (NOAA-Studie 17975; laut Metadaten 805 669 bis −51 Jahre BP, also bis 2001 CE) statt `antarctica2015co2domec-noaa.txt` (endet 805 Jahre BP). W-09: Fetcher lädt zwingend die Komposit-Datei der NOAA-Studie 17975 (antarctica2015co2composite-noaa.txt, laut Metadaten 805 669 bis -51 Jahre BP = 2001 CE), NICHT antarctica2015co2domec-noaa.txt (endet 805 Jahre BP = ca. 1145 CE). Ob der jüngste Abschnitt aus Law Dome stammt, ist in den Metadaten nicht ausgewiesen [UNGEPRÜFT] – Prüfung beim ersten Abruf über Dateikopf und Plausibilitätstest gegen noaa-gml-co2-mlo im Fenster 1958–1978.

**Was man hier leicht falsch versteht:**
- Die Zeitachse ist in Abschnitte geteilt. Links stehen 780 000 Jahre auf gleich viel Platz wie rechts rund 70 Jahre. Der Knopf «800 000 Jahre (streng linear)» zeigt die echte Zeit: Der heutige Anstieg wird dann zu einer senkrechten Linie.
- Die Antarktis-Kurve unten hat eine eigene Achse. Die Antarktis schwankt etwa doppelt so stark wie die ganze Erde. Die Werte lassen sich nicht direkt mit der globalen Temperatur vergleichen.
- Vor 1850 stammen die Werte aus Naturarchiven wie Eis und Baumringen. Diese Archive glätten einzelne Jahre. Ab 1850 stammen sie von Thermometern. Beide Reihen werden getrennt gezeigt und überlappen sich zur Kontrolle.

**No-JS:** `public/grafiken/klimageschichte-800k.svg` + Tabelle (CO₂ und Antarktis-Temperatur je 10 000 Jahre (S1), je 1000 Jahre (S2), je 50 Jahre (S3/S4), je 5 Jahre (S5); globale Temperatur je 50 bzw. 10 Jahre).

### 4.2 Weitere Grafiken im Detail

#### `globale-temperatur-ab-1850` – Globale Temperatur seit 1850

*Abweichung von 1850–1900 in °C* · Seiten: `klima-erwaermungspause`, `klima-es-wird-kaelter-wetter`, `globale-temperatur` · Baseline: 1850–1900 = 0,0 °C (Re-Basing in process_data.py, Offset im JSON-Header) · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `hadcrut-5-2-0-0` | HadCRUT5 mit 95-%-Bereich | messung | `#0072B2` solid | ja | false | Einzeljahre opacity 0.35 + 10-Jahres-Mittel |
| `nasa-gistemp-v4` | GISTEMP v4 | messung | `#D55E00` dashed | nein | true |  |
| `noaa-globaltemp-v6` | NOAAGlobalTemp v6 | messung | `#009E73` dotted | nein | true |  |
| `noaa-star-msu-v5-tlt` | Satellit, untere Lufthülle (ab 1979, optional) | messung | `#CC79A7` dashdot | nein | true | eigene Baseline 1981–2010 → für die Anzeige auf das Mittel der Bodenreihen 1981–2010 verschoben; als unabhängiges Messsystem gekennzeichnet |

- **Interaktion:** Nutzende wählen ein Start- und Endjahr. Das Chart zeichnet die Trendgerade für diesen Zeitraum und daneben den Trend 1970–heute. Voreinstellungen: 1998–2012 und 2016–2023 (kurze Fenster) gegen 1975–heute. Unter 15 Jahren erscheint der Hinweis: «Kurze Zeiträume zeigen vor allem Schwankungen von Jahr zu Jahr.»
- **Unsicherheit:** Das graue Band zeigt den 95-%-Unsicherheitsbereich von HadCRUT5. Vor 1900 ist es breiter, weil es weniger Messstationen gab.
- **Was man hier leicht falsch versteht:** Die Grafik zeigt keine absoluten Temperaturen. Gezeigt wird die Abweichung vom Durchschnitt der Jahre 1850–1900. / Einzelne Jahre springen stark, etwa durch El Niño im Pazifik. Ein kühleres Jahr bedeutet keinen Trendbruch. Die dicke Linie zeigt den Durchschnitt über 10 Jahre. / Die drei Bodenkurven nutzen zum grossen Teil dieselben Wetterstationen. Die Übereinstimmung prüft deshalb vor allem die Rechenwege. Die Satellitenkurve ist ein zweites, eigenes Messsystem.
- **No-JS:** `public/grafiken/globale-temperatur-ab-1850.svg` + Tabelle (Jahresmittel je 10 Jahre für alle Reihen, HadCRUT5 mit unterer/oberer Grenze)

#### `ozeanwaerme-0-2000m` – Wärmeinhalt der Ozeane 0–2000 m

*Abweichung in 10²² Joule; Fehlerband = Standardfehler* · Seiten: `ozeane-kuehlen-ab`, `klima-erwaermungspause`, `ozeanwaerme` · Baseline: Quelle: 1955–2006 (Temperaturbaseline 1850–1900 gilt hier nicht; Wärmeinhalt ist keine Temperatur) · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `noaa-ncei-ohc` | NOAA NCEI, 0–2000 m (ab 1955, Pentaden) | messung | `#0072B2` solid | ja | false | Baseline der Quelle 1955–2006; keine Umrechnung, Achse «Abweichung vom Mittel 1955–2006» |
| `noaa-ncei-ohc` | NOAA NCEI, 0–700 m | messung | `#56B4E9` dashed | nein | true | Sky Blue nur als Linie mit dunkler Kontur (2 px Rand #000000 30 %), sonst Okabe-Ito Bluish Green verwenden |
| `iap-cas-ohc-v4-2` | IAP/CAS, 0–2000 m (Gegenprobe) | messung | `#D55E00` dashed | ja | false | P7-Fallback: nur verlinkt/gerendert, wenn Lizenzklärung positiv; Baseline 2006–2015 → auf NOAA-Mittel 2006–2015 verschoben |

- **Fallback (E-010):** Fallback-Datensätze ['iap-cas-ohc-v4-2']: Serie nur rendern, wenn Lizenz geklärt; sonst ausblenden und Link auf Quellenseite (E-010).
- **Unsicherheit:** Das Band zeigt den Standardfehler. Vor dem Ausbau der Argo-Bojen um 2005 ist es deutlich breiter.
- **Was man hier leicht falsch versteht:** Die Achse zeigt Energie in Joule, nicht Grad Celsius. Ein kleiner Temperaturanstieg im riesigen Ozean entspricht einer gewaltigen Wärmemenge. / Die Werte sind Abweichungen vom Mittel 1955–2006. Der Nullpunkt ist eine Bezugslinie, kein «normaler» Zustand. / Vor 2005 gab es weniger Messungen. Deshalb ist das Band dort breiter. Der Anstieg ist trotzdem in beiden Abschnitten klar zu sehen.
- **No-JS:** `public/grafiken/ozeanwaerme-0-2000m.svg` + Tabelle (Pentadenwerte 0–2000 m mit Standardfehler, 0–700 m)

#### `rohdaten-vs-homogenisiert` – Rohdaten und korrigierte Daten im Vergleich

*Landmittel aus Stationsdaten; °C gegenüber 1850–1900 bzw. dem verfügbaren Teil davon* · Seiten: `klima-daten-manipuliert`, `waermeinseleffekt-messdaten` · Baseline: 1850–1900 = 0,0 °C (Re-Basing in process_data.py, Offset im JSON-Header) (Landmittel; wo 1850–1900 unvollständig, Baseline-Zeitraum im Untertitel nennen) · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `noaa-ghcnm-v4-qcu-qcf` | Unbearbeitete Stationsdaten (qcu) | messung | `#D55E00` dashed | nein | true | Landmittel aus allen Stationen, flächengewichtet auf 5°-Gitter [UNGEPRÜFT: Methode in P10 festlegen und gegen NOAA-Landmittel prüfen] |
| `noaa-ghcnm-v4-qcu-qcf` | Korrigierte Stationsdaten (qcf) | messung | `#0072B2` solid | nein | true |  |
| `meteoschweiz-ogd-nbcn` | Schweiz: Basel, homogene Reihe | messung | `#009E73` solid | nein | true | Originalreihe Basel als Vergleich nur, wenn OGD sie ausliefert; sonst Verweis auf MeteoSchweiz-Seite Original vs. homogen |

- **Zusatzpanel:** Ohne Thermometer-Korrektur: Wärmeinhalt der Ozeane – `noaa-ncei-ohc`
- **Unsicherheit:** Die Kurven zeigen keine Bänder. Die Differenz zwischen den beiden Linien ist die Wirkung der Korrekturen.
- **Was man hier leicht falsch versteht:** Die beiden Linien liegen fast übereinander. Kleine Unterschiede zeigen, wo Messbrüche korrigiert wurden, etwa nach einem Gerätewechsel oder einem Umzug der Station. / Korrigiert werden dokumentierte Sprünge, nicht der Trend. Auch die unbearbeiteten Daten zeigen eine starke Erwärmung. Die Korrekturen ändern vor allem frühe Jahrzehnte. / Die Ozean-Ansicht nutzt kein einziges Landthermometer. Das ist eine zweite, unabhängige Prüfung.
- **No-JS:** `public/grafiken/rohdaten-vs-homogenisiert.svg` + Tabelle (Jahrzehntmittel qcu und qcf sowie Differenz)
- **Offen:** [UNGEPRÜFT] Landmittel-Berechnung aus GHCNm (Gitter, Gewichtung) in P10 festlegen

#### `stadt-land-hochgebirge-ch` – Stadt, Land und Berg: alle werden wärmer

*Jahresmittel ausgewählter Stationen der Schweiz, °C gegenüber 1864–1900* · Seiten: `klima-waermeinseleffekt`, `waermeinseleffekt-messdaten` · Baseline: 1864–1900 (verfügbarer Teil von 1850–1900, im Untertitel benannt); Zusatzpanel 1850–1900 · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `meteoschweiz-ogd-nbcn` | Basel-Binningen (Stadtrand) | messung | `#D55E00` solid | nein | true | Einzeljahre opacity 0.35 + 30-Jahres-Mittel |
| `meteoschweiz-ogd-nbcn` | Genf (Stadt) | messung | `#E69F00` dashed | nein | true | Orange nur mit dunkler Kontur |
| `meteoschweiz-ogd-nbcn` | Säntis (2502 m) | messung | `#0072B2` solid | nein | true |  |
| `meteoschweiz-ogd-nbcn` | Grosser St. Bernhard (2472 m) | messung | `#009E73` dotted | nein | true |  |

- **Zusatzpanel:** Global: Boden und Satellit – `hadcrut-5-2-0-0`, `noaa-star-msu-v5-tlt`
- **Unsicherheit:** Die Stationsreihen sind homogenisiert. Die Unsicherheit wird von MeteoSchweiz nicht als Band ausgeliefert; die dünnen Einzeljahre zeigen die Schwankung.
- **Was man hier leicht falsch versteht:** Die Werte sind Abweichungen vom Mittel 1864–1900 jeder Station. Absolut ist es auf dem Säntis natürlich viel kälter als in Basel. / Bergstationen liegen weit weg von Beton und Asphalt. Zeigen sie denselben Anstieg, kann die Stadtwärme den Trend nicht erklären. / Die Satellitenkurve im unteren Teil misst die Luft selbst aus dem All. Diese Messung nutzt keine Bodenstation.
- **No-JS:** `public/grafiken/stadt-land-hochgebirge-ch.svg` + Tabelle (30-Jahres-Mittel je Station und Differenz zu 1864–1900)
- **Offen:** [UNGEPRÜFT] NBCN-Stationscodes ausser «bas» über STAC-Katalog klären (P10)

#### `co2-mauna-loa-1958` – CO₂-Gehalt der Luft seit 1958

*Monatsmittel am Mauna Loa in ppm; zwei unabhängige Messgruppen* · Seiten: `co2-nur-004-prozent`, `treibhausgase` · Baseline: keine (Absolutkonzentration) · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `noaa-gml-co2-mlo` | NOAA, Monatsmittel | messung | `#0072B2` solid | nein | true | Monatswerte opacity 0.35 + Jahresmittel |
| `scripps-co2-mlo` | Scripps, Monatsmittel | messung | `#D55E00` dashed | nein | true |  |

- **Zusatzpanel:** Wärmewirkung der langlebigen Treibhausgase (W/m²) – `noaa-aggi`
- **Unsicherheit:** Die Messunsicherheit der Monatsmittel ist kleiner als die Linienbreite. Deshalb zeigt die Grafik kein Band.
- **Was man hier leicht falsch versteht:** Die senkrechte Achse beginnt bei 280 ppm statt bei 0. So ist die Veränderung klar zu sehen. Von 280 auf über 426 ppm ist ein Plus von über 52 Prozent. / Das Auf und Ab in jedem Jahr kommt vom Pflanzenwachstum im Norden. Es ist kein Messfehler. / ppm heisst Teile pro Million. 426 ppm sind 0,0426 Prozent. Der kleine Anteil sagt nichts über die Wirkung; die untere Ansicht zeigt die Wärmewirkung.
- **No-JS:** `public/grafiken/co2-mauna-loa-1958.svg` + Tabelle (Jahresmittel NOAA und Scripps je 5 Jahre)

#### `kohlenstoff-fingerabdruck` – Der Fingerabdruck des zusätzlichen CO₂

*Drei Messungen am Mauna Loa: CO₂ steigt, Sauerstoff und Kohlenstoff-13 sinken* · Seiten: `co2-mensch-anteil-winzig`, `isotopen-kohlenstoffbudget` · Baseline: je Reihe eigene Referenzskala (VPDB, SIO-O₂-Skala); keine Umrechnung · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `noaa-gml-co2-mlo` | CO₂ (ppm) | messung | `#0072B2` solid | nein | true |  |
| `scripps-o2-mlo` | Sauerstoff O₂/N₂ (per meg) | messung | `#D55E00` dashed | nein | true |  |
| `noaa-sil-d13c-mlo` | Kohlenstoff-13 δ¹³C (Promille) | messung | `#009E73` dotted | nein | true | Reihe endet 2014; kein Weiterzeichnen |

- **Zusatzpanel:** Kohlenstoffbilanz: Quellen und Senken (GtCO₂ pro Jahr) – `gcb-2025-global-budget` (Manueller Import jeweils im November (E-019); Text-Zahlen aus GCB 2024 bis zur Nachführung)
- **Unsicherheit:** Die Messunsicherheiten sind kleiner als die Schwankung von Monat zu Monat und werden als Hinweis im Tooltip genannt.
- **Was man hier leicht falsch versteht:** Die drei Teilgrafiken haben verschiedene Einheiten und eigene Achsen. Wichtig ist die Richtung: CO₂ steigt, Sauerstoff und Kohlenstoff-13 sinken. / Eine sinkende Kurve bei Sauerstoff heisst nicht, dass die Luft knapp wird. Der Rückgang ist winzig, aber genau messbar. / Die Balken unten zeigen Netto-Flüsse. Die grossen natürlichen Flüsse hin und zurück gleichen sich fast aus. Sichtbar bleibt nur, was netto hinzukommt.
- **No-JS:** `public/grafiken/kohlenstoff-fingerabdruck.svg` + Tabelle (Jahresmittel aller drei Reihen je 5 Jahre; Budgetposten letztes Jahr)

#### `emissionen-laender-perspektiven` – Emissionen eines Landes: vier Blickwinkel

*Jahresanteil, Summe kleiner Länder, Inland gegen Fussabdruck* · Seiten: `deutschland-nur-zwei-prozent`, `china-baut-kohlekraftwerke`, `isotopen-kohlenstoffbudget` · Baseline: keine (Absolutwerte bzw. Anteile) · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |

- **Ansichten:** `jahresanteil` Anteil am Welt-CO₂ (fossil, letztes Jahr) (gcb-2025-national-fossil); `summe-unter-2` Alle Länder unter 2 % zusammen (gcb-2025-national-fossil) – Summe aller Länder mit Anteil < 2 % im letzten Jahr; in Pipeline berechnet, Ergebnis mit Jahr ausweisen; `pro-kopf` Pro Kopf (gcb-2025-national-fossil) – [UNGEPRÜFT] Bevölkerungsreihe nötig; GCB-Datei prüfen, ob pro-Kopf-Spalte enthalten ist. Sonst Ansicht im MVP ausblenden.; `inland-vs-fussabdruck-ch` Schweiz: Inland gegen Fussabdruck (bafu-thg-inventar-ch, bfs-bafu-thg-fussabdruck-ch) – bafu-thg-inventar-ch ist P7-Fallback; Ansicht erscheint, sobald Lizenz geklärt ist, sonst nur Fussabdruck-Reihe mit Link
- **Fallback (E-010):** Fallback-Datensätze ['bafu-thg-inventar-ch']: Serie nur rendern, wenn Lizenz geklärt; sonst ausblenden und Link auf Quellenseite (E-010).
- **Unsicherheit:** GCB nennt für Länderemissionen eine Unsicherheit von einigen Prozent. Der Tooltip nennt sie als Text.
- **Was man hier leicht falsch versteht:** Ein kleiner Anteil eines Landes heisst nicht, dass er bedeutungslos ist. Viele kleine Anteile ergeben zusammen einen grossen Teil der Welt-Emissionen. Die zweite Ansicht zeigt diese Summe. / Die Inlandsemissionen zählen nur, was im Land ausgestossen wird. Der Fussabdruck zählt auch, was für importierte Güter im Ausland entsteht. / Die Fussabdruck-Reihe ist eine Modellrechnung aus Handelsdaten. Das Etikett «Modell» kennzeichnet sie.
- **No-JS:** `public/grafiken/emissionen-laender-perspektiven.svg` + Tabelle (Top-20 Länder plus CH/DE/AT, letztes Jahr; Summe < 2 %)
- **Offen:** [UNGEPRÜFT] Pro-Kopf-Werte (Bevölkerungsquelle)
- **Offen:** Textzahlen GCB 2024 → nach November-Import GCB 2025 nachführen (E-019)

#### `china-strom-mix` – Strom in China und Indien: Kohle, Sonne, Wind

*Jährliche Stromerzeugung in TWh nach Quelle* · Seiten: `china-baut-kohlekraftwerke` · Baseline: keine (Absolutwerte) · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ember-yearly-electricity` | Kohle | messung | `#000000` solid | nein | true |  |
| `ember-yearly-electricity` | Sonne | messung | `#E69F00` solid | nein | true | Orange nur als konturierte Fläche |
| `ember-yearly-electricity` | Wind | messung | `#0072B2` dashed | nein | true |  |

- **Unsicherheit:** Statistische Energiedaten haben kein Fehlerband. Das letzte Jahr kann vorläufig sein und wird so markiert.
- **Was man hier leicht falsch versteht:** Die Grafik zeigt erzeugten Strom, nicht gebaute oder genehmigte Kraftwerke. Ein genehmigtes Kohlekraftwerk kann als Reserve dienen und wenig laufen. / Strom ist nur ein Teil der Emissionen eines Landes. Industrie, Verkehr und Heizen kommen hinzu. / Die Fläche für Sonnenstrom wächst von einem tiefen Niveau aus. Ein steiler Anstieg heisst deshalb nicht, dass Kohle schon kleiner ist.
- **No-JS:** `public/grafiken/china-strom-mix.svg` + Tabelle (TWh je Quelle, je Jahr ab 2000)

#### `sonne-vs-temperatur` – Sonnenstrahlung und Erdtemperatur seit 1950

*Oben: Sonne in W/m²; Mitte: globale Temperatur; unten: Stratosphäre und untere Lufthülle* · Seiten: `sonne-ist-schuld`, `sonnenaktivitaet` · Baseline: 1850–1900 = 0,0 °C (Re-Basing in process_data.py, Offset im JSON-Header) (nur Temperaturpanel); Sonne absolut in W/m² · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `noaa-ncei-tsi-cdr-v03` | Sonnenstrahlung (NOAA-Datenreihe) | messung | `#E69F00` solid | ja | false | Orange nur mit Kontur; Linie in #000000 30 % umrandet |
| `pmod-tsi-zenodo-composite` | Sonnenstrahlung (Davoser Komposit ab 1978) | messung | `#CC79A7` dashed | nein | true |  |
| `nasa-lasp-tsis1-tsi` | Sonnenstrahlung (TSIS-1 ab 2018) | messung | `#009E73` dotted | nein | true |  |
| `hadcrut-5-2-0-0` | Globale Temperatur (HadCRUT5) | messung | `#0072B2` solid | ja | false | Einzeljahre opacity 0.35 + 10-Jahres-Mittel |
| `noaa-star-msu-v5-tlt` | Untere Lufthülle (TLT, Satellit) | messung | `#D55E00` solid | nein | true |  |
| `noaa-star-msu-v5-tlt` | Stratosphäre (TLS, Satellit) | messung | `#0072B2` dashed | nein | true |  |
| `oulu-cosmic-rays-phi` | Kosmische Strahlung (optional) | messung | `#999999` dotted | nein | true | P7-Fallback; nur wenn Lizenz geklärt |

- **Fallback (E-010):** Fallback-Datensätze ['oulu-cosmic-rays-phi']: Serie nur rendern, wenn Lizenz geklärt; sonst ausblenden und Link auf Quellenseite (E-010).
- **Bewusst weggelassen:** silso-sunspot-v2 (NC; im MVP nur als Link auf Quellenseite)
- **Unsicherheit:** Das Band der Sonnenreihe zeigt die Unsicherheit der NOAA-Datenreihe. Die Unterschiede zwischen den drei Sonnenreihen liegen bei Bruchteilen eines W/m².
- **Was man hier leicht falsch versteht:** Die beiden oberen Teilgrafiken haben eigene Achsen. Zwei Kurven nebeneinander beweisen für sich keinen Zusammenhang. Der Vergleich zeigt aber: Die Sonne hat keinen Aufwärtstrend. / Die Sonnenachse beginnt nicht bei 0. Der Zyklus von 11 Jahren wirkt dadurch gross. Er beträgt weniger als ein Tausendstel der Strahlung. / Unten kühlt die Stratosphäre ab, während die untere Luft wärmer wird. Eine stärkere Sonne würde beide Schichten erwärmen.
- **No-JS:** `public/grafiken/sonne-vs-temperatur.svg` + Tabelle (Mittel je 11 Jahre (ein Sonnenzyklus) für Sonne, Temperatur, TLT und TLS)

#### `meereis-arktis-antarktis` – Meereis und Landeis an beiden Polen

*Meereisfläche in Mio. km²; Landeis der Antarktis in Gigatonnen* · Seiten: `klima-antarktis-eis-waechst`, `eisbaeren-nehmen-zu`, `meereis` · Baseline: Meereis absolut (km²); Landeis kumulativ: IMBIE ab 1992-01 = 0, GRAVIS-Mittel 2002–2020 → auf IMBIE 2002-04 angeglichen · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `nsidc-sea-ice-index-v4` | NSIDC Sea Ice Index | messung | `#0072B2` solid | nein | true |  |
| `eumetsat-osisaf-sea-ice-v3` | EUMETSAT OSI SAF (Gegenprobe) | messung | `#D55E00` dashed | nein | true |  |
| `gfz-gravis-ice-sheets` | GRACE/GRACE-FO, Schwerefeld (ab 2002) | messung | `#0072B2` solid | ja | false |  |
| `imbie-ice-sheets` | IMBIE, alle Methoden (1992–2020) | messung | `#009E73` dashed | ja | false |  |

- **Ansichten:** `arktis-september` Arktis, September (nsidc-sea-ice-index-v4, eumetsat-osisaf-sea-ice-v3); `antarktis-februar` Antarktis, Februar (nsidc-sea-ice-index-v4, eumetsat-osisaf-sea-ice-v3); `antarktis-landeis` Antarktis, Landeis (gfz-gravis-ice-sheets, imbie-ice-sheets)
- **Unsicherheit:** Beim Landeis zeigt das Band die Unsicherheit der Satellitenmessung. Beim Meereis sind die Unterschiede zwischen NSIDC und OSI SAF die beste Abschätzung.
- **Was man hier leicht falsch versteht:** Meereis ist gefrorenes Meerwasser und schwimmt. Landeis liegt auf dem Kontinent. Wenn Meereis schmilzt, steigt der Meeresspiegel kaum; wenn Landeis abfliesst, schon. / Das antarktische Meereis schwankt stark von Jahr zu Jahr. Ein einzelnes Jahr mit viel Eis sagt wenig über den Langzeittrend. / Die Landeis-Kurve zeigt die Summe seit Messbeginn. Eine fallende Linie heisst: Jedes Jahr geht netto Eis verloren.
- **No-JS:** `public/grafiken/meereis-arktis-antarktis.svg` + Tabelle (Meereis je Jahr (Sept./Feb.), Landeis je 2 Jahre)

#### `ozon-fckw` – FCKW in der Luft und das Ozonloch

*Oben: FCKW-11 und FCKW-12 in ppt; unten: grösste Fläche des Ozonlochs je Jahr* · Seiten: `ozonloch-war-panikmache`, `ozonloch-schrumpft-nicht-verbot-nutzlos`, `ozonloch-erfolgsgeschichte` · Baseline: keine (Absolutwerte); ODGI: Höchststand = 100 %, 1980 = 0 % · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `noaa-hats-cfc` | FCKW-11 und -12 (NOAA) | messung | `#0072B2` solid | nein | true |  |
| `agage-12box-halocarbons` | FCKW-11 und -12 (AGAGE, Gegenprobe) | messung | `#D55E00` dashed | nein | true |  |
| `noaa-odgi` | Ozon zerstörende Gase, Index (100 % = Höchststand) | messung | `#009E73` dotted | nein | true |  |
| `nasa-ozone-watch` | Ozonloch, grösste Fläche (Mio. km²) | messung | `#CC79A7` solid | nein | true | Einzeljahre als Punkte + 10-Jahres-Mittel |

- **Unsicherheit:** Die Fläche des Ozonlochs schwankt von Jahr zu Jahr stark. Die Punkte zeigen diese Schwankung, die Linie den Durchschnitt über 10 Jahre.
- **Was man hier leicht falsch versteht:** Das Ozonloch öffnet sich jedes Jahr im Südfrühling neu. Ein grosses Ozonloch in einem einzelnen Jahr widerlegt die Erholung nicht. / FCKW bleiben 50 bis über 100 Jahre in der Luft. Deshalb sinkt die obere Kurve langsam, obwohl die Produktion seit Jahrzehnten verboten ist. / Die Erholung zeigt sich zuerst bei den Gasen oben und erst später beim Ozonloch unten.
- **No-JS:** `public/grafiken/ozon-fckw.svg` + Tabelle (FCKW-11/-12 je 5 Jahre; Ozonloch-Fläche je Jahr)

#### `dach-temperatur` – Temperatur in der Schweiz, Deutschland und Österreich

*Jahresmittel, °C gegenüber dem frühesten verfügbaren Teil von 1850–1900; global zum Vergleich* · Seiten: `dach-erwaermt-sich-kaum`, `regional-dach-klima-gletscher`, `klima-es-wird-kaelter-wetter` · Baseline: 1850–1900 bzw. verfügbarer Teil (CH ab 1864, DE ab 1881), in Untertitel und Achse benannt · DACH-Umschalter: ja

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `meteoschweiz-ogd-nbcn` | Schweiz: Mittel homogener NBCN-Stationen | messung | `#D55E00` solid | nein | true | Mittel der NBCN-Stationen mit Reihe ab 1864 [UNGEPRÜFT: Stationsauswahl P10] |
| `dwd-regional-averages-de` | Deutschland: Flächenmittel DWD | messung | `#D55E00` solid | nein | true | Einzeljahre opacity 0.35 + 30-Jahres-Mittel |
| `geosphere-histalp-at` | Österreich: Wien (HISTALP) | messung | `#D55E00` solid | nein | true | Einzeljahre opacity 0.35 + 30-Jahres-Mittel |
| `geosphere-spartacus-v3` | Österreich: Messraster ab 1961 | messung | `#CC79A7` dashed | nein | true | [UNGEPRÜFT] Flächenmittel statt Gitterpunkt 47.5/14.5 – Methode in P10 klären; bis dahin ausblenden |
| `hadcrut-5-2-0-0` | Global (HadCRUT5) zum Vergleich | messung | `#0072B2` dashed | ja | false |  |

- **DACH-Varianten:** CH: Baseline 1864–1900, Textzahl `meteoschweiz-ch2025#ueber-2-grad`; DE: Baseline 1881–1900, Textzahl `uba-lufttemperatur-2026#10-waermste-jahre`; AT: Baseline 1850–1900, Textzahl `geosphere-klimabilanz-2026#messreihe-1767`
- **Unsicherheit:** Das graue Band gehört zur globalen Kurve. Die Länderreihen zeigen ihre Schwankung über die dünnen Einzeljahre.
- **Was man hier leicht falsch versteht:** Die Länderkurve steigt steiler als die globale Kurve. Das ist erwartet: Land erwärmt sich stärker als das Meer, und die Weltkurve schliesst die Ozeane ein. / Die Bezugszeit ist je Land leicht verschieden, weil die Messreihen unterschiedlich früh beginnen. Der Untertitel nennt sie jeweils. / Die Wiener Reihe ist eine einzelne Station. Diese Station steht für Österreich, bis ein Flächenmittel verfügbar ist.
- **No-JS:** `public/grafiken/dach-temperatur-{land}.svg` + Tabelle (30-Jahres-Mittel je Land und global)
- **Offen:** [UNGEPRÜFT] NBCN-Stationsauswahl für das CH-Mittel
- **Offen:** [UNGEPRÜFT] SPARTACUS-Flächenmittel

#### `schweizer-gletscher` – Gletscher der Alpen verlieren Eis

*Jährliche Massenbilanz in Meter Wasseräquivalent; kumuliert seit Messbeginn* · Seiten: `alpengletscher-waren-frueher-schon-klein`, `regional-dach-klima-gletscher`, `klima-waermeinseleffekt` · Baseline: keine (jährliche Bilanz; kumuliert ab erstem gemeinsamen Jahr = 0) · DACH-Umschalter: ja

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `wgms-fog-2026` | Schweizer Referenzgletscher (WGMS) | messung | `#0072B2` solid | ja | false | F-26-Empfehlung: Grafik auf WGMS (CC BY 4.0, ephemer), Textzahlen aus GLAMOS-Bericht |
| `wgms-fog-2026` | Gletscher in Deutschland (WGMS) | messung | `#0072B2` solid | nein | true |  |
| `wgms-fog-2026` | Gletscher in Österreich (WGMS) | messung | `#0072B2` solid | nein | true |  |

- **DACH-Varianten:** CH: Baseline –, Textzahl `–`, Alternative `glamos-massbalance` (NC-Fallback, nur nach Lizenzantwort (E-030)); DE: Baseline –, Textzahl `–`; AT: Baseline –, Textzahl `–`
- **NC-Hinweis:** Falls GLAMOS-Daten eingesetzt werden (nach Lizenzklärung): «Daten: GLAMOS, nur nichtkommerzielle Nutzung, siehe CONTENT-LICENSE.md»
- **Unsicherheit:** Das Band zeigt die Messunsicherheit der Massenbilanz, wie WGMS sie angibt. Früher wurden weniger Gletscher gemessen.
- **Was man hier leicht falsch versteht:** Die Balken zeigen, wie viel Eis ein Gletscher pro Jahr gewinnt oder verliert. Ein Balken unter null heisst Verlust. Die Einheit Meter Wasseräquivalent beschreibt eine Wasserschicht über der ganzen Gletscherfläche. / Die Linie summiert alle Jahre. Ein einzelnes gutes Jahr mit viel Schnee ändert den Verlauf kaum. / Gemessen werden einzelne Referenzgletscher. Der GLAMOS-Bericht rechnet daraus das Volumen aller Schweizer Gletscher hoch.
- **No-JS:** `public/grafiken/schweizer-gletscher-{land}.svg` + Tabelle (Mittlere Bilanz je 5 Jahre; kumuliert)
- **Offen:** F-26: WGMS statt GLAMOS als Grafikquelle bis Lizenzantwort

#### `wetter-vs-klima` – Wetter schwankt, das Klima zeigt den Durchschnitt

*Monatsmittel Basel-Binningen seit 1864 und das Jahresmittel* · Seiten: `klima-es-wird-kaelter-wetter`, `wettervorhersage-keine-woche`, `methoden-datenarten` · Baseline: Absolutwerte °C (Monats- und Jahresmittel); Anomalie-Modus optional gegenüber 1864–1900 · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `meteoschweiz-ogd-nbcn` | Monatsmittel Basel (dünn) | messung | `#999999` solid | nein | true |  |
| `meteoschweiz-ogd-nbcn` | Jahresmittel Basel | messung | `#0072B2` solid | nein | true |  |
| `meteoschweiz-ogd-nbcn` | 30-Jahres-Mittel Basel | messung | `#D55E00` solid | nein | true |  |

- **Unsicherheit:** Die Grafik zeigt keine Bänder. Die grauen Monatswerte zeigen, wie stark das Wetter schwankt.
- **Was man hier leicht falsch versteht:** Die graue Zickzacklinie zeigt einzelne Monate. Die Linie schwankt jedes Jahr zwischen Winter und Sommer. Das ist Wetter und Jahreszeit, kein Trend. / Die rote Linie zeigt den Durchschnitt über 30 Jahre. Erst diese Linie zeigt das Klima, und sie steigt über die Jahrzehnte. / Die Grafik zeigt eine einzelne Station in Basel. Weltweite Aussagen stützen sich auf Tausende Stationen an Land, Bojen im Meer und Satelliten.
- **No-JS:** `public/grafiken/wetter-vs-klima.svg` + Tabelle (Jahresmittel und 30-Jahres-Mittel je 10 Jahre)

#### `datenarten-vergleich` – Vier Datenarten: Messung, Rekonstruktion, Reanalyse, Modell

*Globale Temperatur, °C gegenüber 1850–1900* · Seiten: `methoden-datenarten` · Baseline: 1850–1900 = 0,0 °C (Re-Basing in process_data.py, Offset im JSON-Header) · DACH-Umschalter: nein

| P3-ID | Label | Datenart | Farbe / Stil | Band | lttb | Hinweis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `hadcrut-5-2-0-0` | Messung: HadCRUT5 | messung | `#0072B2` solid | ja | false |  |
| `pages2k-neukom-2019` | Rekonstruktion: PAGES 2k | proxy-rekonstruktion | `#CC79A7` solid | ja | false |  |
| `era5-climate-pulse` | Reanalyse: ERA5 (Tageswerte ab 1940) | reanalyse | `#009E73` dashed | nein | true | Baseline 1991–2020 → 1850–1900 per Offset aus HadCRUT5 (dokumentiert); als «nicht unabhängig» markiert |
| `hausfather-oldmodels-2020` | Modell: frühere Projektionen | modell | `#D55E00` dotted | ja | false |  |

- **Copernicus-Pflichttext:** «Contains modified Copernicus Climate Change Service information [Jahr]. Neither the European Commission nor ECMWF is responsible for any use that may be made of the Copernicus information or data it contains.»
- **Unsicherheit:** Jede Datenart hat ihre eigene Art von Unsicherheit. Die Bänder sind je Datenart beschriftet.
- **Was man hier leicht falsch versteht:** Vier Kurven, die übereinstimmen, sind nicht automatisch vier unabhängige Beweise. ERA5 nutzt dieselben Messungen, die auch in HadCRUT5 stecken. / Die Modellkurve zeigt Projektionen aus der Vergangenheit, nicht die Zukunft. Diese Projektionen lassen sich mit der späteren Messung vergleichen. / Die Reanalyse liefert auch die jüngsten Tage. Diese Werte sind vorläufig und können sich noch ändern.
- **No-JS:** `public/grafiken/datenarten-vergleich.svg` + Tabelle (Mittel je 10 Jahre je Datenart)

## 5. Quellenverzeichnis und Quellenseiten `/quellen/<id>/`

**Pflichtfelder (06-technik Kap. 10):** `id`, `titel`, `institution`, `rang`, `datenart`, `datenart_label`, `zitat`, `doi`, `landing_url`, `download_url`, `lizenz`, `lizenz_pflichten`, `mirror_erlaubt`, `nc_ausnahme`, `ephemeral_filter`, `import_modus`, `baseline`, `einfache_erklaerung`, `rohdaten_basis`, `unabhaengigkeit_hinweis`, `update_intervall`, `karenz_tage`, `zitatstellen`. **P8-Erweiterung:** `quellentyp` (datensatz | literatur | bericht | webseite); Literaturquellen erhalten datenart: null und quellentyp ≠ datensatz; Zod-Schema in P10 erweitern.

**Aufbau:**
1. H1: titel (deutsch) + Institution
1. Badge-Leiste: Datenart (E-002), Lizenz, Mirror-Status, Aktualitäts-Status
1. Abschnitt «Was diese Quelle misst»: einfache_erklaerung (2–4 Sätze, Einfache Sprache)
1. Abschnitt «Rohdaten und Unabhängigkeit»: rohdaten_basis + unabhaengigkeit_hinweis
1. Abschnitt «Stellen, auf die diese Seite verweist»: zitatstellen[] als Liste mit Anker #<zitat_id>, abschnitt, kernaussage und Rücklinks auf alle Seiten mit diesem cite
1. Abschnitt «Aktualität»: FreshnessBadge + letzter erkannter Stand + nächster erwarteter Stand
1. Abschnitt «Herunterladen und zitieren»: zitat, DOI, landing_url, download_url bzw. Fallback-Hinweis
1. Abschnitt «Lizenz»: lizenz, lizenz_pflichten, ggf. NC-Hinweis oder Copernicus-Pflichttext

**Aktualitäts-Status (FreshnessBadge, Warnung ab > 35 Tagen bei Monatsreihen):**
- `aktuell`: letzter Stand ≤ update_intervall + karenz_tage
- `ueberfaellig`: letzter Stand > update_intervall + karenz_tage (Badge gelb, Text «Neuere Daten erwartet»)
- `fehler`: letzter Abruf fehlgeschlagen; letzter guter Stand bleibt sichtbar (Badge rot, Text «Abruf fehlgeschlagen am …»)
- `statisch`: abgeschlossene Datenreihe (z. B. EPICA, PAGES 2k) – kein Badge-Alarm
- `manuell`: manueller Import (gcb-2025-*), Text «Jährlicher Import im November»
- Erkennung: aus 03-datenquellen.yaml (aktualisierung.stand_erkennen) übernommen; Pipeline schreibt stand_erkannt + geprueft_am in data/meta/<id>.json

**Textbausteine:** Fallback – «Diese Rohdaten dürfen aus Lizenzgründen nicht weitergegeben werden. Die Grafik nutzt sie nicht, oder sie wird erst nach Klärung der Lizenz gezeigt. Die Originaldaten sind beim Anbieter abrufbar.» · NC – «Diese Daten dürfen nur nicht kommerziell genutzt werden. Grafiken daraus sind von der CC-BY-Lizenz dieser Seite ausgenommen.» · Ephemer – «Diese Datei ist grösser als 10 MB. Die Datei wird bei jedem Lauf neu geladen und gefiltert, aber nicht im Repository gespeichert.»

**CitationLink:** 400 ms Hover-Vorschau (E-040), Zwei-Stufen-Tap (1. Tap Vorschau, 2. Tap Quellenseite), Zielgrösse ≥ 44 px, Vorschau zeigt titel, abschnitt, kernaussage, datenart, stand; ohne JS normaler Link auf /quellen/<id>/#<zitat_id>.

| ID | Typ | Datenart | Mirror | NC | Import | Intervall / Karenz (Tage) | Zitatstellen |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `epica-bereiter-800kyr-co2` | datensatz | Rekonstruktion (Proxy) | ja |  | statisch | – / – | `bereich-800k`, `anstieg-deglaziation`, `vorindustriell-280`, `ueberlappung-1958-1978` |
| `noaa-gml-co2-mlo` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `mlo-2026-10`, `anstieg-seit-vorindustriell`, `jahresgang` |
| `scripps-co2-mlo` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `parallelmessung` |
| `noaa-aggi` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `co2-groesster-anteil` |
| `scripps-o2-mlo` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `o2-abnahme` |
| `noaa-sil-d13c-mlo` | datensatz | Messung | ja |  | statisch | – / – | `d13c-abnahme` |
| `epica-jouzel-800kyr-temp` | datensatz | Rekonstruktion (Proxy) | ja |  | statisch | – / – | `eiszeitzyklen`, `polare-verstaerkung` |
| `pages2k-neukom-2019` | datensatz | Rekonstruktion (Proxy) | ja |  | statisch | – / – | `ensemble-2000-jahre`, `unsicherheit-vor-1000` |
| `kaufman-temp12k-2020` | datensatz | Rekonstruktion (Proxy) | ja |  | statisch | – / – | `holozaen-band` |
| `hadcrut-5-2-0-0` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `ci-95`, `trend-ab-1850` |
| `nasa-gistemp-v4` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `trend-ab-1880` |
| `noaa-globaltemp-v6` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `trend-ab-1850` |
| `noaa-star-msu-v5-tlt` | datensatz | Messung | ja |  | automatisch | 365 / 90 | `tlt-erwaermung`, `tls-abkuehlung` |
| `noaa-ncei-ohc` | datensatz | Messung | ja |  | automatisch | 92 / 30 | `anstieg-0-2000m`, `fehler-frueh-breiter` |
| `iap-cas-ohc-v4-2` | datensatz | Messung | fallback |  | automatisch | 365 / 60 | `anstieg-0-2000m` |
| `noaa-ghcnm-v4-qcu-qcf` | datensatz | Messung | ja |  | automatisch | 1 / 10 | `qcu-vs-qcf` |
| `meteoschweiz-ogd-nbcn` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `stadt-und-berg`, `basel-monatswerte` |
| `glamos-massbalance` | datensatz | Messung | fallback | ja | automatisch | 365 / 60 | `massenbilanz-reihe` |
| `wgms-fog-2026` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `alpen-massenbilanz` |
| `dwd-regional-averages-de` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `jahresmittel-de` |
| `geosphere-histalp-at` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `wien-ab-1775` |
| `geosphere-spartacus-v3` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `raster-1961-2025` |
| `gcb-2025-national-fossil` | datensatz | Messung | ja |  | manuell_jaehrlich | 365 / 60 | `laenderreihen` |
| `gcb-2025-global-budget` | datensatz | Messung | ja |  | manuell_jaehrlich | 365 / 60 | `senken` |
| `bfs-bafu-thg-fussabdruck-ch` | datensatz | Modell | ja |  | automatisch | 365 / 60 | `fussabdruck-vs-inland` |
| `bafu-thg-inventar-ch` | datensatz | Messung | fallback |  | automatisch | 365 / 60 | `inland-1990-2024` |
| `ember-yearly-electricity` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `china-indien-mix` |
| `nasa-lasp-tsis1-tsi` | datensatz | Messung | ja |  | automatisch | 1 / 10 | `tsi-2018-2026` |
| `noaa-ncei-tsi-cdr-v03` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `kein-trend-seit-1970` |
| `pmod-tsi-zenodo-composite` | datensatz | Messung | ja |  | automatisch | 365 / 90 | `komposit-1978` |
| `oulu-cosmic-rays-phi` | datensatz | Messung | fallback |  | automatisch | 365 / 60 | `kein-trend` |
| `nsidc-sea-ice-index-v4` | datensatz | Messung | ja |  | automatisch | 1 / 10 | `arktis-september`, `antarktis-schwankung` |
| `eumetsat-osisaf-sea-ice-v3` | datensatz | Messung | ja |  | automatisch | 1 / 10 | `gegenprobe` |
| `gfz-gravis-ice-sheets` | datensatz | Messung | ja |  | automatisch | 31 / 20 | `antarktis-verlust` |
| `imbie-ice-sheets` | datensatz | Messung | ja |  | automatisch | 1460 / 365 | `netto-verlust-1992-2020` |
| `nasa-ozone-watch` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `flaeche-1979-2025` |
| `noaa-hats-cfc` | datensatz | Messung | ja |  | automatisch | 183 / 45 | `fckw-ruecklauf` |
| `agage-12box-halocarbons` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `fckw-gegenprobe` |
| `noaa-odgi` | datensatz | Messung | ja |  | automatisch | 365 / 60 | `rueckgang-seit-hoechststand` |
| `era5-climate-pulse` | datensatz | Reanalyse | ja |  | automatisch | 1 / 10 | `tageswerte` |
| `hausfather-oldmodels-2020` | datensatz | Modell | ja |  | statisch | – / – | `14-von-17` |
| `ipcc-ar6-wg1` | sachstandsbericht | Literatur / Bericht | nein |  | statisch | – / – | `mensch-hauptursache`, `land-schneller`, `wetter-klima`, `paleo-co2-rueckkopplung`, `aerosole-1950-1970` |
| `ipcc-ar6-wg3` | sachstandsbericht | Literatur / Bericht | nein |  | statisch | – / – | `laenderverantwortung` |
| `wmo-sogc-2025` | sachstandsbericht | Literatur / Bericht | nein |  | statisch | – / – | `11-waermste-jahre`, `energieungleichgewicht`, `ozean-18-fach` |
| `feldman-2015` | fachartikel | Literatur / Bericht | nein |  | statisch | – / – | `gegenstrahlung-2000-2010` |
| `friedlingstein-2025-gcb2024` | fachartikel | Literatur / Bericht | nein |  | statisch | – / – | `fossil-2024`, `senken-haelfte`, `china-2024`, `laenderanteile` |
| `hausfather-2017` | fachartikel | Literatur / Bericht | nein |  | statisch | – / – | `korrektur-bestaetigt` |
| `wickham-2013` | fachartikel | Literatur / Bericht | nein |  | statisch | – / – | `laendlich-gleicher-trend` |
| `shakun-2012` | fachartikel | Literatur / Bericht | nein |  | statisch | – / – | `co2-vor-globaler-erwaermung` |
| `parrenin-2013` | fachartikel | Literatur / Bericht | nein |  | statisch | – / – | `verzug-klein` |
| `glamos-bericht-2026` | amt | Literatur / Bericht | nein |  | statisch | – / – | `fast-20-prozent-seit-2021`, `42-6-km3`, `verlust-2022-2026-doppelt`, `hochalpin-bis-3800` |
| `meteoschweiz-homogen` | amt | Literatur / Bericht | nein |  | statisch | – / – | `original-vs-homogen` |
| `meteoschweiz-a-bis-z` | amt | Literatur / Bericht | nein |  | statisch | – / – | `nullgradgrenze`, `wetter-vs-klima` |
| `meteoschweiz-ch2025` | amt | Literatur / Bericht | nein |  | statisch | – / – | `ueber-2-grad`, `hitze-haeufiger` |
| `uba-lufttemperatur-2026` | amt | Literatur / Bericht | nein |  | statisch | – / – | `10-waermste-jahre` |
| `geosphere-klimabilanz-2026` | amt | Literatur / Bericht | nein |  | statisch | – / – | `messreihe-1767` |
| `iucn-pbsg-2024` | amt | Literatur / Bericht | nein |  | statisch | – / – | `20-teilpopulationen`, `abkommen-1973` |
| `molnar-2020` | fachartikel | Literatur / Bericht | nein |  | statisch | – / – | `fastengrenzen` |
| `wmo-unep-ozon-2022` | sachstandsbericht | Literatur / Bericht | nein |  | statisch | – / – | `erholung-2040-2066`, `montreal-wirkt`, `jahresschwankung`, `fckw-11-aufgedeckt`, `world-avoided` |
| `bafu-ozonschicht-2022` | amt | Literatur / Bericht | nein |  | statisch | – / – | `verschwinden-2060-2075` |

## 6. Weitere Seiten

### 6.1 Methodik `/methodik/` – So arbeiten wir: Datenarten, Quellen und Lizenzen

**Woher stammen die Daten?** (`#datenarten`)

Nicht jede Zahl entsteht auf dieselbe Art. Deshalb trägt jede Grafik ein Etikett mit einer von vier Datenarten.
- **Messung:** Direkte Ablesung mit einem Gerät, etwa Thermometer, Tauchbojen oder Satelliten. Messreihen reichen meist 50 bis 170 Jahre zurück.
- **Rekonstruktion:** Indirekte Werte aus Naturarchiven wie Eisbohrkernen, Baumringen oder Korallen. Rekonstruktionen reichen weit zurück, sind aber unschärfer.
- **Reanalyse:** Messdaten und ein Wettermodell zusammen, etwa ERA5. Eine Reanalyse füllt Lücken zwischen Stationen, ist aber keine unabhängige Quelle zu diesen Messungen.
- **Modell:** Berechnung nach physikalischen Gesetzen im Computer. Modelle beantworten «Was wäre, wenn»-Fragen und tragen immer eine Spannweite.

*Grafik:* `datenarten-vergleich`

**Wann sind zwei Quellen wirklich unabhängig?** (`#unabhaengigkeit`)

Vier Forschungsgruppen können aus denselben Wetterstationen vier Temperaturkurven berechnen. Das prüft die Rechenwege, nutzt aber dieselben Rohdaten. Unabhängig wird ein Ergebnis erst, wenn verschiedene Messsysteme dasselbe zeigen. Beispiele sind Thermometer an Land, Bojen im Meer, Satelliten und Gletscher. Jede Quellenseite nennt deshalb ihre Rohdatenbasis.

**Wie eine Antwort aufgebaut ist** (`#aufbau`)

Jede Seite beginnt mit dem Fakt in der Überschrift. Danach folgt die Behauptung in einem markierten Kasten. Der Abschnitt «Was daran stimmt» nennt den wahren Kern. «Wo der Fehlschluss liegt» erklärt den Denkfehler. «Was wir sicher wissen – und was unsicher bleibt» trennt Gesichertes von Offenem.

**Wie Unsicherheit beschrieben wird** (`#unsicherheit`)

Unsicherheit wird als Zahlenbereich angegeben. Wörter wie «wahrscheinlich» folgen der Skala des Weltklimarats: wahrscheinlich heisst über 66 Prozent, sehr wahrscheinlich über 90 Prozent, so gut wie sicher über 99 Prozent.

**Warum die lange Zeitachse in Abschnitte geteilt ist** (`#zeitachse`)

800 000 Jahre passen nicht gut auf einen Bildschirm. Die Leitgrafik teilt die Zeit deshalb in fünf Abschnitte mit eigenem Massstab. Gestrichelte Linien zeigen jeden Massstabswechsel. Der Knopf «streng linear» zeigt jederzeit die echte Zeit.

**Wie aktuell die Daten sind** (`#aktualitaet`)

Ein automatischer Ablauf lädt die Daten regelmässig neu. Jede Grafik zeigt ihren Datenstand. Ist eine Reihe länger nicht erneuert worden, erscheint ein Hinweis. Einige Datensätze werden einmal jährlich von Hand eingespielt, etwa das Global Carbon Budget im November.

**Lizenzen** (`#lizenzen`)

Der Programmcode steht unter der MIT-Lizenz. Eigene Texte und Grafiken stehen unter CC BY 4.0. Grafiken aus Daten mit Einschränkung «nicht kommerziell» sind ausgenommen; die Liste steht in CONTENT-LICENSE.md. Einige Rohdaten dürfen nicht weitergegeben werden. Für sie zeigt die Quellenseite nur den Link zur Originalquelle.

*NC-Datensätze:* `berkeley-earth-hr`, `silso-sunspot-v2`, `glamos-massbalance`, `faostat-crops-livestock`, `bafu-empa-kunststoffe-ch`

**Nutzung ohne Internet** (`#offline`)

Die Seite lässt sich als App auf dem Startbildschirm speichern. Bereits besuchte Seiten und Grafiken bleiben dann ohne Netz lesbar. Ohne JavaScript erscheint jede Grafik als Bild mit einer Tabelle der Werte.

**Fehler melden** (`#fehler-melden`)

Fehler und Hinweise lassen sich über die Kontaktadresse im Impressum oder als Issue im öffentlichen Repository melden.

### 6.2 Glossar `/glossar/`

| Begriff | Erklärung |
| :--- | :--- |
| Anomalie | Abweichung eines Werts von einem Durchschnitt über einen Bezugszeitraum, hier meist 1850–1900. |
| Argo | Weltweites Netz von über 3 000 Tauchbojen, die Temperatur und Salzgehalt bis 2 000 m Tiefe messen. |
| Baseline | Bezugszeitraum, gegen den Abweichungen berechnet werden. Auf dieser Seite meist 1850–1900. |
| CO₂ (Kohlendioxid) | Gas, das beim Verbrennen von Kohle, Öl und Gas entsteht und Wärmestrahlung zurückhält. |
| Datenart | Etikett jeder Grafik: Messung, Rekonstruktion, Reanalyse oder Modell. |
| Eisbohrkern | Eiszylinder aus einem Gletscher oder Eisschild. Eingeschlossene Luftblasen zeigen die Luft von früher. |
| El Niño | Natürliche, alle paar Jahre auftretende Erwärmung im tropischen Pazifik, die die Welttemperatur kurzzeitig erhöht. |
| FCKW | Fluorchlorkohlenwasserstoffe; künstliche Gase, die Ozon zerstören und seit dem Montreal-Protokoll verboten sind. |
| Fehlerband | Bereich um eine Kurve, in dem der wahre Wert mit hoher Wahrscheinlichkeit liegt. |
| Fussabdruck (konsumbasiert) | Emissionen, die für den Konsum eines Landes entstehen, auch wenn sie im Ausland anfallen. |
| Holozän | Die aktuelle Warmzeit seit rund 11 700 Jahren. |
| Homogenisierung | Korrektur von Messreihen um Sprünge durch Standort- oder Gerätewechsel. |
| Landeis | Eis, das auf Land liegt, etwa der antarktische Eisschild. Schmilzt es ins Meer, steigt der Meeresspiegel. |
| Massenbilanz | Unterschied zwischen Schneezuwachs und Schmelze eines Gletschers in einem Jahr. |
| Meereis | Gefrorenes Meerwasser, das auf dem Ozean schwimmt. |
| Milanković-Zyklen | Langsame Schwankungen der Erdbahn, die Eiszeiten auslösen. |
| Modell | Berechnung nach physikalischen Gesetzen im Computer. |
| Montreal-Protokoll | Abkommen von 1987, mit dem die Staaten den Ausstieg aus FCKW beschlossen. |
| Nullgradgrenze | Höhe, ab der die Lufttemperatur unter 0 °C liegt. |
| Ozonloch | Starke Abnahme des Ozons über der Antarktis, jedes Jahr im Südfrühling. |
| ppm | Teile pro Million. 426 ppm CO₂ heisst: 426 von einer Million Luftteilchen sind CO₂. |
| Proxy / Rekonstruktion | Indirekter Wert aus Naturarchiven wie Eis, Baumringen oder Sedimenten. |
| Reanalyse | Kombination aus Messungen und einem Wettermodell; nicht unabhängig von den eingeflossenen Messungen. |
| Rückkopplung | Wirkung, die eine Veränderung verstärkt oder abschwächt, etwa CO₂ aus wärmeren Meeren. |
| Senke | Speicher, der CO₂ aus der Luft aufnimmt, etwa Ozeane und Wälder. |
| Stratosphäre | Luftschicht in etwa 10 bis 50 km Höhe. |
| Suess-Effekt | Abnahme von Kohlenstoff-13 und Kohlenstoff-14 in der Luft durch fossiles CO₂. |
| TSI | Gesamte Sonnenstrahlung, die oberhalb der Lufthülle ankommt; rund 1 361 W/m². |
| Wärmeinseleffekt | Höhere Temperatur in Städten durch Beton, Asphalt und Abwärme. |
| Wasseräquivalent | Menge Wasser, die beim Schmelzen von Eis oder Schnee entsteht. |

### 6.3 Impressum `/impressum/` (Platzhalter, E-029)

**Status:** PLATZHALTER – wird vom Projektinhaber manuell finalisiert (E-029)

- Verantwortlich für den Inhalt: [NAME – vom Projektinhaber einzusetzen]
- Adresse: Güterstrasse 10, 8952 Schlieren, Postfach 382, Schweiz (vorläufig, E-029)
- Kontakt: [PROJEKT-E-MAIL – vom Projektinhaber einzusetzen]
- Art des Angebots: private, nicht kommerzielle Informationsseite ohne Werbung und ohne Verkauf
- Haftung für Links: Die verlinkten Quellen liegen in der Verantwortung ihrer Anbieter.
- Lizenzen: Code MIT, eigene Texte und Grafiken CC BY 4.0, Ausnahmen siehe CONTENT-LICENSE.md

> [FACHPERSON] Ob eine Postfachanschrift für Lesende in Deutschland nach § 18 MStV bzw. § 5 DDG genügt, ist nicht abschliessend geklärt (07-recht.md). Vor Launch durch eine Fachperson prüfen lassen.

*Build-Regel:* Build-Warnung (nicht Fehler), solange Platzhalter in eckigen Klammern enthalten sind; Launch-Checkliste blockiert

### 6.4 Datenschutz `/datenschutz/` (Art. 19 DSG (CH) und Art. 13 DSGVO (für Lesende in der EU))

- **Verantwortliche Stelle:** Siehe Impressum.
- **Hosting:** Die Seite wird über Cloudflare Workers (Static Assets) der Cloudflare, Inc., USA, ausgeliefert. Beim Aufruf verarbeitet Cloudflare technisch nötige Daten wie IP-Adresse, Zeitpunkt und angefragte Seite. Das dient der Auslieferung und der Sicherheit. Cloudflare handelt als Auftragsbearbeiter auf Grundlage des Customer Data Processing Addendum.
- **Übermittlung in die USA:** Cloudflare, Inc. ist unter dem EU-U.S. Data Privacy Framework und dem Swiss-U.S. Data Privacy Framework zertifiziert. Die Zertifizierung ist laut Prüfung vom 28.11.2026 bis 15.09.2027 gültig.
- **Keine Analyse und kein Tracking:** Die Seite nutzt keine Webanalyse. Cloudflare Web Analytics ist deaktiviert. Es gibt keine Cookies zu Werbe- oder Analysezwecken.
- **Keine fremden Dienste:** Schriften, Skripte und Grafikbibliotheken werden von der eigenen Domain geladen. Es werden keine externen Schriftdienste und keine fremden CDNs eingebunden.
- **Speicherung im Browser:** Die Seite speichert im lokalen Speicher des Browsers (localStorage) nur Einstellungen der Oberfläche, etwa das gewählte Land im Umschalter oder den Hell-/Dunkelmodus. Diese Daten verlassen das Gerät nicht.
- **Offline-Nutzung:** Für die Nutzung ohne Internet speichert der Browser Seiten und Daten im eigenen Zwischenspeicher. Diese Daten werden nicht übertragen.
- **Links zu Quellen:** Beim Klick auf eine externe Quelle gelten die Datenschutzregeln des jeweiligen Anbieters.
- **Rechte:** Auskunft, Berichtigung und Löschung lassen sich über die Kontaktadresse im Impressum verlangen.

*Prüfhinweis:* P9 prüft DPF-Gültigkeit und DPA-Verweis gegen 07-recht.md; Ablaufdatum 2027-09-15 in Launch-Checkliste aufnehmen

### 6.5 Phase-2-Vorschau `/bald/` – Diese Themen folgen als Nächstes

Nach dem Start folgen vier Themen zu Lösungen, mit Fokus auf die Schweiz. Dazu kommt eine genauere Ansicht der letzten 12 000 Jahre. Keine Daten, keine Zahlen auf dieser Seite – nur Ankündigung, damit nichts ungeprüft erscheint.

- `erneuerbare-energien` – Erneuerbare Energien (Winterstrom, Speicher und Netz in der Schweiz)
- `elektromobilitaet` – Elektroautos (Lebenszyklus mit Schweizer Strommix (PSI-Ökobilanz))
- `waermepumpen` – Wärmepumpen (Altbau und Frost: Felddaten aus der Schweiz)
- `kosten-klimaschutz` – Kosten des Klimaschutzes (Kosten und vermiedene Schäden für die Schweiz)
- `holozaen-2000-jahre` – Holozän und die letzten 2 000 Jahre (Detailvergleich der Rekonstruktionen (E-024))

### 6.6 DachSwitcher `src/components/DachSwitcher.astro`

- Einsatz: `dach-temperatur`, `schweizer-gletscher`; regional-dach-klima-gletscher (E-009); andere Seiten zeigen keinen Umschalter
- Länder: CH Schweiz (Standard), DE Deutschland, AT Österreich
- element: role=radiogroup mit drei Schaltflächen (min. 44 px)
- tastatur: Pfeiltasten wechseln, Enter/Leertaste wählt
- aria_live: polite – kündigt Land, Datensatz und Bezugszeitraum an
- url_parameter: ?land=CH|DE|AT (teilbarer Link; überschreibt localStorage)
- speicherung: localStorage-Schlüssel antischwurb.land (nur UI-Präferenz, vgl. Datenschutz)
- Wechsel tauscht Datensatz, Untertitel (Baseline), Quellenliste und Textzahl im Kasten unter der Grafik
- Die globale Vergleichskurve bleibt sichtbar
- Ohne JavaScript: alle drei Länder als <details>-Blöcke mit SVG und Tabelle untereinander
- Textbausteine: CH: Schweiz: [über 2,0 °C wärmer als vorindustriell](/quellen/meteoschweiz-ch2025/#ueber-2-grad). · DE: Deutschland: [alle zehn wärmsten Jahre seit 1881 im 21. Jahrhundert](/quellen/uba-lufttemperatur-2026/#10-waermste-jahre). · AT: Österreich: [Messreihe seit 1767 mit neuen Rekorden](/quellen/geosphere-klimabilanz-2026/#messreihe-1767).
- Datenquellen: CH: meteoschweiz-ogd-nbcn, wgms-fog-2026 (Gletscher), glamos-massbalance (Fallback, NC, erst nach E-030) · DE: dwd-regional-averages-de, wgms-fog-2026 (Gletscher) · AT: geosphere-histalp-at, geosphere-spartacus-v3 (ab Klärung Flächenmittel), wgms-fog-2026 (Gletscher)

## 7. Lückenliste und Ausblick

### 7.1 Die 8 `[UNGEPRÜFT]`-Einträge aus P3

| ID | Status | Folge für MVP | Betroffene Seiten |
| :--- | :--- | :--- | :--- |
| `gcb-2025-global-budget` | manuell_jaehrlich (E-019) | Textzahlen aus GCB 2024; nach November-Import nachführen | co2-mensch-anteil-winzig, co2-folgt-temperatur |
| `gcb-2025-national-fossil` | manuell_jaehrlich (E-019) | Länderanteile/China-Zahlen nachführen | deutschland-nur-zwei-prozent, china-baut-kohlekraftwerke |
| `nasa-ceres-ebaf-ed4-2` | deaktiviert_mvp (E-018, Earthdata-Token) | Energieungleichgewicht im MVP nur über wmo-sogc-2025 zitiert | ozeane-kuehlen-ab |
| `socat-v2026` | ephemer > 10 MB, Phase 2 (ozeanversauerung) | nicht im MVP | – |
| `carbon-majors-db` | deaktiviert_mvp (E-018) + Fallback | nicht im MVP | – |
| `climdex-hadex3-ghcndex` | Fallback, Phase 2 (extremwetter-attribution) | Hitzerekord-Verhältnis für klima-es-wird-kaelter-wetter erst in Phase 2 | – |
| `copernicus-effis-jones2022` | Phase 2 (waldbraende) | nicht im MVP | – |
| `nasa-glossac-v2-24` | deaktiviert_mvp (E-018) | Vulkan-Aerosole erst Phase 2 | – |

**E-018:** MVP ohne Secrets – `nasa-ceres-ebaf-ed4-2`, `nasa-glossac-v2-24`, `carbon-majors-db` sind `deaktiviert_mvp`. **E-019:** `gcb-2025-*` als manueller Import jeweils im November; bis dahin stammen Textzahlen aus GCB 2024 (Friedlingstein et al. 2025) und werden danach nachgeführt.

### 7.2 Neue offene Punkte aus P8 `[UNGEPRÜFT]`
- Law Dome im jüngsten Abschnitt von antarctica2015co2composite-noaa.txt (W-09) – beim ersten Abruf prüfen; Fallback separate Law-Dome-Datei
- Pro-Kopf-Werte für emissionen-laender-perspektiven (Bevölkerungsquelle fehlt in P3)
- NBCN-Stationscodes ausser bas (Genf, Säntis, Grosser St. Bernhard) über STAC-Katalog
- SPARTACUS-Flächenmittel Österreich (bisher Gitterpunkt 47.5/14.5)
- GHCNm-Landmittel-Methode (Gitter, Gewichtung) für rohdaten-vs-homogenisiert
- CH-Mittel aus NBCN (Stationsauswahl) für dach-temperatur

### 7.3 Phase 2 und Phase 3
- **Phase 2:** 4 Lösungs-Bereiche mit CH-Fokus (E-006): erneuerbare-energien, elektromobilitaet, waermepumpen, kosten-klimaschutz
- **Phase 2:** holozaen-2000-jahre: Detailvergleich Kaufman vs. Osman (E-024)
- **Phase 2:** Projekt-CSVs für CH-Berichtsdaten ohne Bulk-CSV (E-028)
- **Phase 2:** GLAMOS- und BLV-Lizenzmails vor Launch (E-030); bis dahin glamos-massbalance Fallback
- **Phase 2:** nasa-ceres-ebaf-ed4-2 und nasa-glossac-v2-24 mit Secret nachrüsten (E-018)
- **Phase 3:** pfas-und-nitrat-panikmache in zwei Behauptungen aufteilen (E-014)
- **Phase 3:** Umwelt-Behauptungen mit verbreitung.stufe niedrig nachrangig behalten (E-015)

## 8. Übergabe an P9 und P10

### 8.1 Übergabeauflagen P6 → P10
- Free-Plan-Limits Workers Static Assets (Dateianzahl, Grösse) gegen Datenvolumen prüfen
- ECharts axisLabel.customValues in 6.1.0 prüfen (Fallback markLine-Labels)
- Earthdata-Token-Laufzeit (Phase 2, E-018)
- Kurz-ID bfe-ogd35 meint bfe-ogd35-elektrizitaet-monat
- Zod-Schema: Feld quellentyp + datenart nullable für Literaturquellen
- remark-citations.ts: Build-Abbruch bei unbekannter quelle_id#zitat_id (Liste aus 08-seiten.yaml)

### 8.2 Linter-Ergebnis

Fehler: 0 · Warnungen: 0

| Seite | H1 | Beh. | Kurz | Kern | Fehlschl. | Unsich. | Missv. | Nachfr. | Fazit | Gesamt | Ø Satz | max Satz | Quellen im Fehlschluss |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `klima-es-wird-kaelter-wetter` | 9 | 13 | 27 | 45 | 90 | 46 | 65 | 137 | 21 | 453 | 9.2 | 18 | 3 |
| `klima-erwaermungspause` | 7 | 10 | 25 | 45 | 90 | 52 | 65 | 95 | 24 | 413 | 9.3 | 15 | 3 |
| `klima-waermeinseleffekt` | 7 | 13 | 19 | 40 | 89 | 52 | 58 | 136 | 25 | 439 | 9.1 | 18 | 4 |
| `klima-daten-manipuliert` | 7 | 10 | 21 | 40 | 91 | 45 | 56 | 141 | 19 | 430 | 8.3 | 16 | 4 |
| `co2-nur-004-prozent` | 10 | 15 | 23 | 37 | 87 | 56 | 70 | 86 | 29 | 413 | 9.8 | 16 | 2 |
| `klima-gab-es-schon-immer` | 9 | 10 | 19 | 38 | 85 | 47 | 101 | 83 | 23 | 415 | 9.8 | 18 | 3 |
| `co2-folgt-temperatur` | 8 | 17 | 23 | 39 | 86 | 47 | 101 | 87 | 24 | 432 | 9.3 | 17 | 3 |
| `co2-mensch-anteil-winzig` | 8 | 16 | 23 | 39 | 97 | 45 | 60 | 137 | 29 | 454 | 9.6 | 16 | 4 |
| `deutschland-nur-zwei-prozent` | 8 | 13 | 24 | 38 | 94 | 58 | 59 | 135 | 23 | 452 | 10.1 | 18 | 3 |
| `china-baut-kohlekraftwerke` | 10 | 13 | 20 | 46 | 87 | 49 | 56 | 128 | 27 | 436 | 9.7 | 17 | 3 |
| `sonne-ist-schuld` | 7 | 13 | 19 | 43 | 89 | 49 | 64 | 135 | 27 | 446 | 9.1 | 14 | 3 |
| `ozeane-kuehlen-ab` | 6 | 14 | 19 | 37 | 85 | 48 | 57 | 145 | 24 | 435 | 9.6 | 15 | 3 |
| `klima-antarktis-eis-waechst` | 8 | 12 | 18 | 38 | 85 | 47 | 59 | 145 | 24 | 436 | 9.0 | 18 | 3 |
| `eisbaeren-nehmen-zu` | 7 | 13 | 21 | 42 | 93 | 45 | 59 | 130 | 22 | 432 | 9 | 16 | 3 |
| `ozonloch-war-panikmache` | 7 | 16 | 25 | 41 | 85 | 51 | 58 | 133 | 22 | 438 | 10.0 | 16 | 3 |
| `ozonloch-schrumpft-nicht-verbot-nutzlos` | 7 | 15 | 21 | 41 | 88 | 50 | 58 | 126 | 25 | 431 | 9.7 | 15 | 3 |
| `alpengletscher-waren-frueher-schon-klein` | 10 | 16 | 22 | 37 | 88 | 46 | 60 | 143 | 20 | 442 | 10.2 | 16 | 3 |
| `dach-erwaermt-sich-kaum` | 9 | 19 | 23 | 43 | 93 | 52 | 60 | 93 | 28 | 420 | 10.6 | 19 | 4 |
| `wettervorhersage-keine-woche` | 8 | 19 | 25 | 45 | 93 | 48 | 65 | 118 | 24 | 445 | 8.9 | 19 | 3 |

Wortzählung ohne cite-Markup (nur Linktext). Lesbarkeitsformeln (Flesch-Amstad, WSTF) und der menschliche Verständlichkeitscheck (R-12) folgen in P9/CI.

### 8.3 Prüfliste P9: Sätze mit Zahlen ohne eigenes cite

Diese Aussagen stammen überwiegend aus 02-behauptungen.yaml oder sind abgeleitete Allgemeinaussagen. P9 prüft jede und ergänzt bei Bedarf eine Zitatstelle oder streicht die Zahl.

- klima-es-wird-kaelter-wetter.kurzantwort: «Klima ist der Durchschnitt über mindestens 30 Jahre.»
- klima-es-wird-kaelter-wetter.unsicherheit: «Gesichert ist der Anstieg der globalen Mitteltemperatur seit 1850.»
- klima-es-wird-kaelter-wetter.unsicherheit: «Im 19. Jahrhundert ist er breiter, weil es weniger Stationen gab.»
- klima-erwaermungspause.wahrer_kern: «Zwischen etwa 2000 und 2012 stieg die Lufttemperatur tatsächlich langsamer.»
- klima-erwaermungspause.fehlschluss: «Der Trick liegt in der Wahl des Startjahrs. 1998 und 2016 waren El-Niño-Jahre und besonders heiss.»
- klima-erwaermungspause.unsicherheit: «Ein Trend über weniger als 15 Jahre ist deshalb wenig aussagekräftig.»
- klima-erwaermungspause.nachfrage1: «Die langsamere Erwärmung der Luft um 2000 bis 2012 wurde intensiv untersucht.»
- klima-erwaermungspause.nachfrage2: «Für die globale Temperatur gelten meist mindestens 30 Jahre als Klimazeitraum.»
- klima-daten-manipuliert.unsicherheit: «Gesichert ist: Mit und ohne Korrektur zeigt die Welt eine starke Erwärmung seit 1850.»
- klima-daten-manipuliert.nachfrage1: «Ein Beispiel: Ein Thermometer wird 1960 von einem sonnigen Dach auf eine schattige Wiese versetzt.»
- co2-nur-004-prozent.wahrer_kern: «Das sind gut 0,04 Prozent.»
- co2-nur-004-prozent.wahrer_kern: «Rund 99 Prozent der trockenen Luft bestehen aus Stickstoff und Sauerstoff.»
- co2-nur-004-prozent.unsicherheit: «Gesichert ist der Anstieg von rund 280 ppm vor der Industrialisierung auf über 426 ppm heute.»
- co2-nur-004-prozent.nachfrage2: «Seit 1958 wird am Mauna Loa auf Hawaii ununterbrochen gemessen.»
- klima-gab-es-schon-immer.fehlschluss: «Dieser Anstieg geschah in rund 170 Jahren.»
- klima-gab-es-schon-immer.unsicherheit: «Gesichert sind die Eiszeitzyklen und der schnelle Anstieg seit 1850.»
- co2-mensch-anteil-winzig.nachfrage1: «Er enthält weniger Kohlenstoff-13.»
- co2-mensch-anteil-winzig.nachfrage2: «Die Seite zu Vulkanen folgt in Phase 2.»
- deutschland-nur-zwei-prozent.unsicherheit: «Die Zahlen auf dieser Seite stammen aus dem Global Carbon Budget 2024.»
- deutschland-nur-zwei-prozent.unsicherheit: «Nach dem Import der Ausgabe 2025 werden die Zahlen nachgeführt.»
- china-baut-kohlekraftwerke.unsicherheit: «Die Zahlen auf dieser Seite stammen aus dem Global Carbon Budget 2024.»
- china-baut-kohlekraftwerke.unsicherheit: «Nach dem Import der Ausgabe 2025 werden die Zahlen nachgeführt.»
- china-baut-kohlekraftwerke.nachfrage1: «China hat aber auch rund 1,4 Milliarden Menschen.»
- sonne-ist-schuld.kurzantwort: «Satelliten messen die Sonnenstrahlung seit über 40 Jahren.»
- sonne-ist-schuld.wahrer_kern: «Die Strahlung der Sonne schwankt in einem Zyklus von etwa 11 Jahren.»
- sonne-ist-schuld.unsicherheit: «Gesichert ist: Die Sonnenstrahlung hat seit den 1970er-Jahren nicht zugenommen.»
- sonne-ist-schuld.unsicherheit: «Für den globalen Anstieg seit 1970 spielt das keine wesentliche Rolle.»
- ozeane-kuehlen-ab.wahrer_kern: «Eine frühe Auswertung von Meeresdaten zeigte um 2006 kurzzeitig eine Abkühlung.»
- ozeane-kuehlen-ab.fehlschluss: «Die Abkühlung um 2003 bis 2005 stammte von fehlerhaften Tiefensensoren einzelner Bojen und Sonden.»
- ozeane-kuehlen-ab.fehlschluss: «Die Autoren korrigierten das 2007 selbst.»
- ozeane-kuehlen-ab.fehlschluss: «Heute messen über 3 000 Argo-Bojen bis in 2 000 m Tiefe.»
- ozeane-kuehlen-ab.unsicherheit: «Gesichert ist der stetige Anstieg der Ozeanwärme seit 1955.»
- ozeane-kuehlen-ab.unsicherheit: «Unsicher bleibt, wie viel Wärme in grösserer Tiefe unter 2 000 m gespeichert wird.»
- ozeane-kuehlen-ab.nachfrage3: «Der Wärmeinhalt bis 2 000 m Tiefe zeigt aber die gesamte gespeicherte Wärme.»
- klima-antarktis-eis-waechst.unsicherheit: «Gesichert ist der Nettoverlust des antarktischen Landeises seit den 1990er-Jahren.»
- klima-antarktis-eis-waechst.unsicherheit: «Unsicher ist, warum das Meereis bis 2014 zunahm und danach so stark abfiel.»
- klima-antarktis-eis-waechst.nachfrage1: «Eine einzelne Studie kam 2015 zu diesem Ergebnis.»
- eisbaeren-nehmen-zu.kurzantwort: «Mehrere Bestände erholten sich nach dem Jagdabkommen von 1973.»
- eisbaeren-nehmen-zu.unsicherheit: «Gesichert ist der Rückgang des arktischen Sommer-Meereises seit 1979.»
- eisbaeren-nehmen-zu.unsicherheit: «Die Prognose bis 2100 beruht auf einem Modell und hängt stark von den künftigen Emissionen ab.»
- eisbaeren-nehmen-zu.fakten_fazit: «Das Jagdabkommen von 1973 half vielen Beständen.»
- ozonloch-war-panikmache.wahrer_kern: «Das Ozonloch steht heute viel seltener in den Schlagzeilen als in den 1980er- und 1990er-Jahren.»
- ozonloch-war-panikmache.fehlschluss: «Das nennt man Präventionsparadoxon. 1987 beschlossen die Staaten im Montreal-Protokoll gemeinsam den Ausstieg aus FCKW.»
- ozonloch-schrumpft-nicht-verbot-nutzlos.unsicherheit: «Gesichert ist der Rückgang der Ozon zerstörenden Gase seit den 1990er-Jahren.»
- ozonloch-schrumpft-nicht-verbot-nutzlos.fakten_fazit: «Weil FCKW Jahrzehnte in der Luft bleiben, dauert die Heilung bis nach 2060.»
- alpengletscher-waren-frueher-schon-klein.wahrer_kern: «Einzelne Pässe und Gletscherzungen waren in früheren Warmphasen tatsächlich zeitweise kleiner als im 19. Jahrhundert.»
- alpengletscher-waren-frueher-schon-klein.unsicherheit: «Gesichert ist der starke Eisverlust seit 2000.»
- alpengletscher-waren-frueher-schon-klein.nachfrage1: «Laut Forschung vergletscherte er vor rund 2 000 Jahren wieder oder war ein Nebenübergang.»
- alpengletscher-waren-frueher-schon-klein.nachfrage2: «Die Zahlen im Text stammen aus dem GLAMOS-Bericht 2026.»
- dach-erwaermt-sich-kaum.wahrer_kern: «Sehr heisse Tage mit über 35 Grad gab es in Mitteleuropa auch im 19. und 20. Jahrhundert.»
- dach-erwaermt-sich-kaum.fakten_fazit: «Die Schweiz liegt bereits über 2 °C über dem vorindustriellen Stand.»
- dach-erwaermt-sich-kaum.nachfrage1: «Land erwärmt sich schneller als Wasser, und Wasser bedeckt rund 71 Prozent der Erde.»
- wettervorhersage-keine-woche.wahrer_kern: «Ob es am 14. Juni um 15 Uhr in Zürich regnet, ist Tage im Voraus kaum zu sagen.»
- wettervorhersage-keine-woche.fehlschluss: «Ein Vergleich hilft: Niemand weiss, ob am 15. Juli in zehn Jahren die Sonne scheint.»

### 8.4 Hinweise an P9 (inhaltlich)
- **Pro-Kopf-Vergleich Schweiz:** Territorial liegt die Schweiz pro Kopf nahe am Weltdurchschnitt; deutlich darüber liegt sie erst mit dem konsumbasierten Fussabdruck [UNGEPRÜFT]. Die P2-Antwort «pro Kopf … weit über dem Weltdurchschnitt» wurde deshalb nicht übernommen; die Seite argumentiert mit Summe kleiner Länder und Fussabdruck.
- **Zitatstellen mit Herkunft P4/P2:** `epica-bereiter-800kyr-co2#anstieg-deglaziation` (1–2 ppm/Jahrhundert) und `#ueberlappung-1958-1978` (±1–2 ppm) werden in der Pipeline nachgerechnet.
- **Dynamische Zitatstellen:** `noaa-gml-co2-mlo#mlo-2026-10` und `#anstieg-seit-vorindustriell` ändern sich monatlich; Text nennt den Monat explizit.
- **Satellitenzeit:** «seit über 40 Jahren» (Sonnenmessung ab 1978) bewusst konservativ formuliert.

## 9. P8-Arbeitsfestlegungen und neue Fragen

- **A-P8-01 Slug:** `deutschland-nur-zwei-prozent` erscheint öffentlich als `/behauptungen/nur-zwei-prozent/` (Schweizer Anker, DACH-neutral). Weitere Slugs kürzen die IDs nur, wo die ID lang ist.
- **A-P8-02 Methodik-Pfad:** `methoden-datenarten` wird als `/methodik/` («So arbeiten wir») ausgeliefert; `/themen/methoden-datenarten/` leitet per 301 weiter.
- **A-P8-03 Literaturquellen:** Berichte und Studien (IPCC, WMO, GLAMOS-Bericht u. a.) erhalten eigene Quellenseiten mit `quellentyp` und `datenart: null`, damit jede Textzahl eine Zitatstelle hat (Zod-Erweiterung in P10).
- **A-P8-04 Dritte Nachfrage:** Wo die Gesamtlänge sonst unter 400 Wörtern läge, ergänzt P8 eine dritte, belegte Nachfrage.
- **A-P8-05 Länder-Achsen:** DACH-Baseline = verfügbarer Teil von 1850–1900 (CH 1864–1900, DE 1881–1900, AT 1850–1900), jeweils im Untertitel benannt.
- **A-P8-06 Bewusst ohne NC im MVP-Chart:** `berkeley-earth-hr` und `silso-sunspot-v2` erscheinen nur als Quellenlink, nicht als Serie.
- **A-P8-07 E-027 umgesetzt:** «Skeptiker:innen»/«Leser:innen» in `05-kommunikation.md` ersetzt; `05-kommunikation.yaml` enthielt keine solche Form und wurde um `gender_sonderzeichen_muster` und `anrede_verboten` ergänzt. **Nachziehen:** `rules/05-kommunikation.yaml` im Repo `SeTi100/antischwurb` braucht denselben Zusatz. Interne Dokumente mit Restformen (nur vermerkt, E-025 lässt research/00–07 unberührt): `04-proxys.md` Z. 212, `01-themen.yaml` Z. 957, Frontmatter `00-offene-fragen.md`.

**Neue Fragen an den Projektinhaber (in 00-offene-fragen.md eingetragen; Arbeitsfestlegungen A-P8-01–07 am Ende von 00-entscheidungen.md):**
- **F-26:** Gletscher-Hauptgrafik auf WGMS (CC BY 4.0) statt GLAMOS (NC, Fallback bis Antwort nach E-030)? *Empfehlung:* WGMS für die Grafik, GLAMOS-Bericht 2026 für die Textzahlen.
- **F-27:** Pro-Kopf-Ansicht in `emissionen-laender-perspektiven`: Bevölkerungsquelle ergänzen (z. B. UN World Population Prospects, P3 prüft) oder Ansicht im MVP weglassen? *Empfehlung:* im MVP weglassen, Fussabdruck-Ansicht zeigen; Pro-Kopf in Phase 2.

## Anhang A – Volltext der 19 Behauptungsseiten

Lesefassung: cite-Links sind als Markdown-Links auf `/quellen/<id>/#<zitat_id>` dargestellt. Massgeblich für den Build ist die cite-Syntax in `08-seiten.yaml`.

### Kalte Tage sind Wetter, die Erde erwärmt sich trotzdem

`klima-es-wird-kaelter-wetter` · `/behauptungen/es-wird-kaelter/` · Bereich `globale-temperatur` · Vertrauen HOCH

> **Häufige Behauptung:** «Es schneit doch noch und dieser Sommer war kühl – wo bleibt die Erderwärmung?»

**Kurzantwort:** Kalte Tage an einem Ort sind Wetter. Klima ist der Durchschnitt über mindestens 30 Jahre. [Die Jahre 2015 bis 2025 waren weltweit die elf wärmsten seit Messbeginn](/quellen/wmo-sogc-2025/#11-waermste-jahre).

**Hauptgrafik:** `wetter-vs-klima` (messung; Fehlerband: ja)

**Was daran stimmt**

Einzelne Tage, Wochen oder ganze Jahreszeiten können auch heute sehr kalt sein. Schnee im April oder ein kühler Sommer kommen in der Schweiz, in Deutschland und in Österreich weiterhin vor. Das Wetter schwankt von Tag zu Tag stark. Wer das erlebt, beschreibt eine echte Beobachtung.

**Wo der Fehlschluss liegt** – *Rosinenpickerei* (Verwechslung von Wetter und Klima)

Hier wird ein einzelner kalter Moment herausgegriffen und als Beweis genommen. Das nennt man Rosinenpickerei. Wetter beschreibt den kurzfristigen Zustand an einem Ort. [Klima ist die Statistik des Wetters über lange Zeiträume, meist 30 Jahre](/quellen/ipcc-ar6-wg1/#wetter-klima). Ein kalter Tag in Mitteleuropa sagt deshalb wenig über den weltweiten Verlauf. Am selben Tag kann es anderswo ungewöhnlich warm sein. Die lange Messreihe aus Basel zeigt beides zugleich: [Der Jahresgang bleibt gleich, das Jahresmittel steigt über die Jahrzehnte](/quellen/meteoschweiz-ogd-nbcn/#basel-monatswerte). Auch weltweit steigt die Temperatur seit dem späten 19. Jahrhundert, [mit Schwankungen von Jahr zu Jahr](/quellen/hadcrut-5-2-0-0/#trend-ab-1850).

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der Anstieg der globalen Mitteltemperatur seit 1850. Alle grossen Messreihen zeigen ihn. [Zu jedem Monatswert gibt es einen 95-%-Unsicherheitsbereich](/quellen/hadcrut-5-2-0-0/#ci-95). Im 19. Jahrhundert ist er breiter, weil es weniger Stationen gab. Offen bleibt, wie kalt ein einzelner Winter ausfällt. Das hängt von kurzfristigen Wetterlagen ab.

**Was man hier leicht falsch versteht**

- Die graue Zickzacklinie zeigt einzelne Monate. Die Linie schwankt jedes Jahr zwischen Winter und Sommer. Das ist Wetter und Jahreszeit, kein Trend.
- Die rote Linie zeigt den Durchschnitt über 30 Jahre. Erst diese Linie zeigt das Klima, und sie steigt über die Jahrzehnte.
- Die Grafik zeigt eine einzelne Station in Basel. Weltweite Aussagen stützen sich auf Tausende Stationen an Land, Bojen im Meer und Satelliten.

**Häufige Nachfragen**

- *Warum heisst es heute Klimawandel statt Erderwärmung?* Beide Begriffe stehen seit Jahrzehnten in der Fachliteratur. «Klimawandel» umfasst mehr als die Temperatur. Dazu gehören veränderter Niederschlag und schmelzendes Eis. Die gemessene Erwärmung hält an: [2015 bis 2025 waren die elf wärmsten Jahre der Messgeschichte](/quellen/wmo-sogc-2025/#11-waermste-jahre).
- *Zählt ein Rekordwinter nicht auch?* Ein Rekordwinter ist ein echtes Wetterereignis. Für das Klima zählt aber die Summe aller Tage über viele Jahre. In Deutschland [liegen alle zehn wärmsten Jahre seit 1881 im 21. Jahrhundert](/quellen/uba-lufttemperatur-2026/#10-waermste-jahre). Einzelne kalte Winter ändern an dieser Reihenfolge nichts.
- *Warum ist es im Alpenraum trotzdem manchmal so kalt?* Kalte Luft aus dem Norden oder Osten erreicht die Schweiz auch heute. Solche Wetterlagen gehören zum normalen Wetter. Solche Kälteperioden beginnen heute aber von einem höheren Durchschnitt aus. [In der Schweiz liegt die Temperatur bereits über 2,0 °C über dem vorindustriellen Stand](/quellen/meteoschweiz-ch2025/#ueber-2-grad).

Kalte Tage gibt es weiterhin. Über Jahrzehnte und weltweit betrachtet steigt die Temperatur trotzdem deutlich. Wetter und Klima beschreiben verschiedene Zeiträume.

**Quellen und Rohdaten:** [Homogene Klimamessreihen der Schweiz (MeteoSchweiz, NBCN)](/quellen/meteoschweiz-ogd-nbcn/), [Globale Oberflächentemperatur HadCRUT5 (Met Office / CRU)](/quellen/hadcrut-5-2-0-0/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 1 (2021)](/quellen/ipcc-ar6-wg1/), [WMO: Zustand des globalen Klimas 2025 (erschienen 2026)](/quellen/wmo-sogc-2025/), [Umweltbundesamt: Trends der Lufttemperatur in Deutschland](/quellen/uba-lufttemperatur-2026/), [Klimazukunft Schweiz CH2025 (MeteoSchweiz, 2025)](/quellen/meteoschweiz-ch2025/)

---

### Die Erwärmung geht weiter, kurze Zeiträume täuschen

`klima-erwaermungspause` · `/behauptungen/erwaermungspause/` · Bereich `globale-temperatur` · Vertrauen HOCH

> **Häufige Behauptung:** «Seit einigen Jahren erwärmt sich die Erde gar nicht mehr.»

**Kurzantwort:** Wer ein besonders heisses Jahr als Start wählt, sieht für kurze Zeit eine flache Linie. [Der Wärmeinhalt der Ozeane steigt dagegen seit Jahrzehnten ohne Pause](/quellen/noaa-ncei-ohc/#anstieg-0-2000m).

**Hauptgrafik:** `globale-temperatur-ab-1850` (messung; Fehlerband: ja)

**Was daran stimmt**

Die globale Jahrestemperatur steigt nicht wie eine gerade Linie. Der Wert schwankt von Jahr zu Jahr deutlich. Ein wichtiger Grund ist El Niño, eine natürliche Erwärmung im Pazifik. Zwischen etwa 2000 und 2012 stieg die Lufttemperatur tatsächlich langsamer. Die Forschung hat diese Phase genau untersucht.

**Wo der Fehlschluss liegt** – *Rosinenpickerei* (Startpunkt-Wahl)

Der Trick liegt in der Wahl des Startjahrs. 1998 und 2016 waren El-Niño-Jahre und besonders heiss. Wer dort beginnt und nur wenige Jahre betrachtet, erhält eine scheinbar flache Linie. [Über den ganzen Zeitraum steigt die Temperatur seit dem späten 19. Jahrhundert deutlich](/quellen/hadcrut-5-2-0-0/#trend-ab-1850). Die Luft ist zudem nur ein kleiner Wärmespeicher. Mehr als neun Zehntel der zusätzlichen Wärme landen im Meer. [Die Ozeane nehmen jährlich etwa das 18-Fache des menschlichen Energieverbrauchs an Wärme auf](/quellen/wmo-sogc-2025/#ozean-18-fach). Diese Wärmeaufnahme lief auch in der angeblichen Pause weiter. [Eine zweite, unabhängige Auswertung zeigt denselben stetigen Anstieg](/quellen/iap-cas-ohc-v4-2/#anstieg-0-2000m).

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der langfristige Anstieg der Luft- und der Meerestemperatur. [Die Jahre 2015 bis 2025 waren die elf wärmsten der Messgeschichte](/quellen/wmo-sogc-2025/#11-waermste-jahre). Unsicher bleibt, wie stark einzelne Jahre schwanken. El Niño und La Niña lassen sich nur einige Monate im Voraus abschätzen. Ein Trend über weniger als 15 Jahre ist deshalb wenig aussagekräftig.

**Was man hier leicht falsch versteht**

- Die Grafik zeigt keine absoluten Temperaturen. Gezeigt wird die Abweichung vom Durchschnitt der Jahre 1850–1900.
- Einzelne Jahre springen stark, etwa durch El Niño im Pazifik. Ein kühleres Jahr bedeutet keinen Trendbruch. Die dicke Linie zeigt den Durchschnitt über 10 Jahre.
- Die drei Bodenkurven nutzen zum grossen Teil dieselben Wetterstationen. Die Übereinstimmung prüft deshalb vor allem die Rechenwege. Die Satellitenkurve ist ein zweites, eigenes Messsystem.

**Häufige Nachfragen**

- *Haben Forschende nicht selbst über eine Pause diskutiert?* Ja. Die langsamere Erwärmung der Luft um 2000 bis 2012 wurde intensiv untersucht. Zwei Gründe stellten sich heraus: Die Ozeane nahmen mehr Wärme auf, und in der Arktis fehlten Messstationen. Seither wurden die damaligen Rekorde deutlich übertroffen.
- *Wie lang muss ein Zeitraum für einen Trend sein?* Für die globale Temperatur gelten meist mindestens 30 Jahre als Klimazeitraum. [So definiert der Weltklimarat Klima als Statistik des Wetters über lange Zeiträume](/quellen/ipcc-ar6-wg1/#wetter-klima). In der Grafik lassen sich Start- und Endjahr frei wählen. Kurze Fenster springen stark, lange zeigen den Anstieg.

Einzelne Jahre schwanken, doch der Anstieg über Jahrzehnte hält an. Die Ozeane speichern ohne Unterbruch zusätzliche Wärme. Eine echte Pause zeigt keine der Messreihen.

**Quellen und Rohdaten:** [Globale Oberflächentemperatur HadCRUT5 (Met Office / CRU)](/quellen/hadcrut-5-2-0-0/), [Globale Oberflächentemperatur GISTEMP v4 (NASA)](/quellen/nasa-gistemp-v4/), [Globale Oberflächentemperatur NOAAGlobalTemp v6 (NOAA)](/quellen/noaa-globaltemp-v6/), [Wärmeinhalt der Ozeane (NOAA NCEI)](/quellen/noaa-ncei-ohc/), [Wärmeinhalt der Ozeane (IAP/CAS, China)](/quellen/iap-cas-ohc-v4-2/), [WMO: Zustand des globalen Klimas 2025 (erschienen 2026)](/quellen/wmo-sogc-2025/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 1 (2021)](/quellen/ipcc-ar6-wg1/)

---

### Auch fern von Städten steigt die Temperatur

`klima-waermeinseleffekt` · `/behauptungen/waermeinseleffekt/` · Bereich `waermeinseleffekt-messdaten` · Vertrauen HOCH

> **Häufige Behauptung:** «Die steigenden Temperaturen kommen nur daher, dass Messstationen heute in wachsenden Städten stehen.»

**Kurzantwort:** Städte sind tatsächlich wärmer als ihr Umland. [Ländliche Stationen allein ergeben aber praktisch denselben Erwärmungstrend wie alle Stationen zusammen](/quellen/wickham-2013/#laendlich-gleicher-trend).

**Hauptgrafik:** `stadt-land-hochgebirge-ch` (messung; Fehlerband: ja)

**Was daran stimmt**

Städte sind oft spürbar wärmer als das Land rundherum, besonders in der Nacht. Beton, Asphalt und Gebäude speichern Wärme. Dazu kommt Abwärme aus Verkehr und Heizungen. Man nennt das den städtischen Wärmeinseleffekt. Er ist seit Jahrzehnten gut bekannt und messbar.

**Wo der Fehlschluss liegt** – *Ausblenden unabhängiger Daten* (Falsche Ursache)

Das Argument nimmt eine echte Ursache und erklärt damit zu viel. Die Stadtwärme ist bekannt und wird in den Messreihen korrigiert. Entscheidend ist ein Gegentest mit Orten ohne Stadt. [Stationen in Städten und auf Bergen zeigen beide einen klaren Temperaturanstieg](/quellen/meteoschweiz-ogd-nbcn/#stadt-und-berg). Messbojen im offenen Meer stehen weit weg von jedem Asphalt. [Der Wärmeinhalt der Ozeane steigt trotzdem seit Jahrzehnten](/quellen/noaa-ncei-ohc/#anstieg-0-2000m). Auch die Gletscher verlieren Eis. [Die gemessenen Schweizer Gletscher reichen bis 3 800 m ü. M.](/quellen/glamos-bericht-2026/#hochalpin-bis-3800). Schliesslich messen Satelliten die Luft aus dem All. [Auch dort erwärmt sich die untere Lufthülle](/quellen/noaa-star-msu-v5-tlt/#tlt-erwaermung).

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist: Land, Meer, Gletscher und Satelliten zeigen denselben Erwärmungstrend. Unsicher ist, wie stark die Stadtwärme einzelne Stationen beeinflusst. Das hängt von Lage und Bauweise ab. Städte bedecken zudem nur einen kleinen Teil der Erdoberfläche. Für das globale Mittel ist der Effekt deshalb klein. [Auch ohne Stadtstationen bleibt der Trend praktisch gleich](/quellen/wickham-2013/#laendlich-gleicher-trend).

**Was man hier leicht falsch versteht**

- Die Werte sind Abweichungen vom Mittel 1864–1900 jeder Station. Absolut ist es auf dem Säntis natürlich viel kälter als in Basel.
- Bergstationen liegen weit weg von Beton und Asphalt. Zeigen sie denselben Anstieg, kann die Stadtwärme den Trend nicht erklären.
- Die Satellitenkurve im unteren Teil misst die Luft selbst aus dem All. Diese Messung nutzt keine Bodenstation.

**Häufige Nachfragen**

- *Viele Stationen stehen an Flughäfen. Verfälscht das die Daten?* Flughäfen können lokal wärmer sein als ihre Umgebung. Für den globalen Trend spielt das kaum eine Rolle. [Ländliche Stationen allein ergeben praktisch denselben Trend](/quellen/wickham-2013/#laendlich-gleicher-trend). Zudem fliessen Meeresmessungen ein, die mit Flughäfen nichts zu tun haben.
- *Warum wird dann nicht nur auf dem Land gemessen?* Viele lange Messreihen begannen in Städten, weil dort Wetterdienste und Universitäten sassen. Diese alten Reihen sind wertvoll, weil sie weit zurückreichen. Deshalb werden sie behalten und die Stadtwärme wird korrigiert. [MeteoSchweiz veröffentlicht dazu Original- und korrigierte Reihen zum Vergleich](/quellen/meteoschweiz-homogen/#original-vs-homogen).
- *Wie werden Stadtstationen korrigiert?* Fachleute vergleichen eine Stadtstation mit Stationen in der Umgebung. Steigt sie über Jahre schneller als ihre Nachbarn, wird der Unterschied als Messbruch erkannt. Danach wird die Reihe angepasst. Diese Schritte sind öffentlich beschrieben und lassen sich mit den Rohdaten nachprüfen.

Städte sind wärmer, doch die Erwärmung zeigt sich auch auf Bergen, im Meer, an Gletschern und in Satellitendaten. Die Stadtwärme erklärt den globalen Trend nicht.

**Quellen und Rohdaten:** [Homogene Klimamessreihen der Schweiz (MeteoSchweiz, NBCN)](/quellen/meteoschweiz-ogd-nbcn/), [Wärmeinhalt der Ozeane (NOAA NCEI)](/quellen/noaa-ncei-ohc/), [Satelliten-Temperatur der Lufthülle (NOAA STAR, TLT und TLS)](/quellen/noaa-star-msu-v5-tlt/), [Einfluss städtischer Wärmeinseln auf die Landtemperatur (Wickham et al. 2013)](/quellen/wickham-2013/), [GLAMOS: Jahresbericht Schweizer Gletscher 2025/2026](/quellen/glamos-bericht-2026/), [Globale Oberflächentemperatur HadCRUT5 (Met Office / CRU)](/quellen/hadcrut-5-2-0-0/), [MeteoSchweiz: Homogene Messreihen ab 1864](/quellen/meteoschweiz-homogen/)

---

### Korrigierte und unbearbeitete Messdaten zeigen dieselbe Erwärmung

`klima-daten-manipuliert` · `/behauptungen/daten-manipuliert/` · Bereich `waermeinseleffekt-messdaten` · Vertrauen HOCH

> **Häufige Behauptung:** «Die Temperaturdaten werden nachträglich manipuliert, um eine Erwärmung zu erzeugen.»

**Kurzantwort:** Messreihen werden korrigiert, wenn Geräte oder Standorte wechseln. Das ist öffentlich dokumentiert. [Unbearbeitete und bereinigte Stationsdaten zeigen beide eine starke Erwärmung](/quellen/noaa-ghcnm-v4-qcu-qcf/#qcu-vs-qcf).

**Hauptgrafik:** `rohdaten-vs-homogenisiert` (messung; Fehlerband: ja)

**Was daran stimmt**

Alte Temperaturreihen werden nachträglich korrigiert. Das nennt man Homogenisierung. Das ist nötig, wenn eine Station umzieht, ein Gerät getauscht wird oder sich die Ablesezeit ändert. Solche Wechsel erzeugen Sprünge in der Reihe, die nichts mit dem Klima zu tun haben.

**Wo der Fehlschluss liegt** – *Unterstellung* (Fehlerkorrektur mit Fälschung verwechselt)

Das Argument setzt eine übliche Fehlerkorrektur mit Betrug gleich. Jede Messtechnik korrigiert dokumentierte Messbrüche. Die Korrekturen sind öffentlich. [MeteoSchweiz veröffentlicht Original- und homogene Reihen ab 1864 zum direkten Vergleich](/quellen/meteoschweiz-homogen/#original-vs-homogen). Der wichtigste Test ist der Vergleich mit den Rohdaten. [Auch die unbearbeiteten Stationsdaten zeigen eine starke Erwärmung](/quellen/noaa-ghcnm-v4-qcu-qcf/#qcu-vs-qcf). Bei den Meeresdaten wurde zusätzlich mit Geräten geprüft, die keine Korrektur brauchen. [Diese Geräte bestätigen die korrigierten Werte](/quellen/hausfather-2017/#korrektur-bestaetigt). Schliesslich zeigen auch Messungen ganz ohne Landthermometer denselben Trend. [Der Wärmeinhalt der Ozeane steigt seit Jahrzehnten ohne Pause](/quellen/noaa-ncei-ohc/#anstieg-0-2000m). Eine Fälschung müsste also viele unabhängige Messsysteme zugleich betreffen.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist: Mit und ohne Korrektur zeigt die Welt eine starke Erwärmung seit 1850. Unsicher ist die genaue Grösse einzelner Korrekturen an einzelnen Stationen. [Für das globale Mittel gibt es einen 95-%-Unsicherheitsbereich, der im 19. Jahrhundert breiter ist](/quellen/hadcrut-5-2-0-0/#ci-95). Dieser Bereich wird in der Grafik gezeigt.

**Was man hier leicht falsch versteht**

- Die beiden Linien liegen fast übereinander. Kleine Unterschiede zeigen, wo Messbrüche korrigiert wurden, etwa nach einem Gerätewechsel oder einem Umzug der Station.
- Korrigiert werden dokumentierte Sprünge, nicht der Trend. Auch die unbearbeiteten Daten zeigen eine starke Erwärmung. Die Korrekturen ändern vor allem frühe Jahrzehnte.
- Die Ozean-Ansicht nutzt kein einziges Landthermometer. Das ist eine zweite, unabhängige Prüfung.

**Häufige Nachfragen**

- *Warum muss man alte Daten überhaupt anfassen?* Ein Beispiel: Ein Thermometer wird 1960 von einem sonnigen Dach auf eine schattige Wiese versetzt. Danach misst es plötzlich kühlere Werte. Ohne Korrektur entstünde ein künstlicher Sprung. Die Korrektur macht die Reihe wieder vergleichbar, so wie bei einer neu geeichten Waage.
- *Wurden bei Wetterkarten im Fernsehen nicht die Farben geändert?* Manche Sender haben ihre Farbskalen überarbeitet, damit Karten besser lesbar sind. Die gemessenen Gradzahlen dahinter bleiben gleich. [Die Stationswerte sind frei abrufbar und lassen sich selbst prüfen](/quellen/meteoschweiz-ogd-nbcn/#stadt-und-berg). Eine andere Farbe ändert keinen Messwert. Die Zahlen auf dieser Seite stammen direkt aus diesen Rohdaten.
- *Werden alte Werte immer nach unten korrigiert?* Nein. Korrekturen wirken in beide Richtungen, je nach Art des Messbruchs. Bei Meerestemperaturen wurden frühe Werte sogar nach oben korrigiert. [Messsysteme ohne Korrekturbedarf bestätigen die korrigierten Meeresdaten](/quellen/hausfather-2017/#korrektur-bestaetigt). Die Korrekturen erzeugen also keine künstliche Erwärmung.

Korrekturen gleichen bekannte Messbrüche aus und sind öffentlich dokumentiert. Rohdaten, korrigierte Daten und unabhängige Messsysteme zeigen dieselbe starke Erwärmung.

**Quellen und Rohdaten:** [Wetterstationen weltweit: Rohdaten und bereinigte Daten (GHCNm v4)](/quellen/noaa-ghcnm-v4-qcu-qcf/), [MeteoSchweiz: Homogene Messreihen ab 1864](/quellen/meteoschweiz-homogen/), [Prüfung der Meeres-Temperaturkorrekturen (Hausfather et al. 2017)](/quellen/hausfather-2017/), [Homogene Klimamessreihen der Schweiz (MeteoSchweiz, NBCN)](/quellen/meteoschweiz-ogd-nbcn/), [Globale Oberflächentemperatur HadCRUT5 (Met Office / CRU)](/quellen/hadcrut-5-2-0-0/), [Wärmeinhalt der Ozeane (NOAA NCEI)](/quellen/noaa-ncei-ohc/)

---

### Wenig CO₂ in der Luft hält trotzdem viel Wärme zurück

`co2-nur-004-prozent` · `/behauptungen/co2-nur-004-prozent/` · Bereich `treibhausgase` · Vertrauen HOCH

> **Häufige Behauptung:** «CO₂ macht nur 0,04 Prozent der Luft aus – das kann das Klima gar nicht beeinflussen.»

**Kurzantwort:** Stickstoff und Sauerstoff lassen Wärmestrahlung fast ungehindert durch. CO₂ hält sie zurück. [Am Boden kommt messbar mehr Wärmestrahlung im Wellenbereich von CO₂ an](/quellen/feldman-2015/#gegenstrahlung-2000-2010).

**Hauptgrafik:** `co2-mauna-loa-1958` (messung; Fehlerband: ja)

**Was daran stimmt**

CO₂ ist tatsächlich nur ein kleiner Teil der Luft. [Im Oktober 2026 lag der Monatswert am Mauna Loa bei 426,69 ppm](/quellen/noaa-gml-co2-mlo/#mlo-2026-10). Das sind gut 0,04 Prozent. Rund 99 Prozent der trockenen Luft bestehen aus Stickstoff und Sauerstoff.

**Wo der Fehlschluss liegt** – *Falscher Massstab* (Anteil mit Wirkung verwechselt)

Das Argument schliesst von der Menge auf die Wirkung. Für die Wärme zählt aber, ob ein Gas Wärmestrahlung aufnimmt. Stickstoff und Sauerstoff tun das praktisch nicht. Die grosse Menge dieser Gase spielt hier deshalb keine Rolle. CO₂ nimmt Wärmestrahlung in bestimmten Wellenlängen auf und gibt sie teilweise zum Boden zurück. [Diese Rückstrahlung hat zwischen 2000 und 2010 messbar zugenommen](/quellen/feldman-2015/#gegenstrahlung-2000-2010). Kleine Mengen wirken auch im Alltag stark. Ein halbes Promille Alkohol im Blut verändert das Fahrverhalten. [Unter den langlebigen Treibhausgasen liefert CO₂ den grössten Teil der zusätzlichen Wärmewirkung](/quellen/noaa-aggi/#co2-groesster-anteil).

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der Anstieg von rund 280 ppm vor der Industrialisierung auf über 426 ppm heute. [Das ist ein Plus von über 52 Prozent](/quellen/noaa-gml-co2-mlo/#anstieg-seit-vorindustriell). Gesichert ist auch die Wärmewirkung von CO₂ im Labor und in der Atmosphäre. Unsicher bleibt, wie stark Wolken und Wasserdampf diese Wirkung zusätzlich verstärken. Diese Spannweite steht auf der Seite zu Rückkopplungen.

**Was man hier leicht falsch versteht**

- Die senkrechte Achse beginnt bei 280 ppm statt bei 0. So ist die Veränderung klar zu sehen. Von 280 auf über 426 ppm ist ein Plus von über 52 Prozent.
- Das Auf und Ab in jedem Jahr kommt vom Pflanzenwachstum im Norden. Es ist kein Messfehler.
- ppm heisst Teile pro Million. 426 ppm sind 0,0426 Prozent. Der kleine Anteil sagt nichts über die Wirkung; die untere Ansicht zeigt die Wärmewirkung.

**Häufige Nachfragen**

- *0,04 Prozent bleiben doch winzig?* Entscheidend ist die Zahl der CO₂-Moleküle über jedem Quadratmeter Boden. Die Luftschicht ist viele Kilometer hoch. Wärmestrahlung trifft auf ihrem Weg nach oben auf sehr viele CO₂-Moleküle. Darum genügt ein kleiner Anteil, um einen Teil der Wärme zurückzuhalten.
- *Woher weiss man, dass der CO₂-Anstieg echt ist?* Seit 1958 wird am Mauna Loa auf Hawaii ununterbrochen gemessen. [Eine zweite, unabhängige Messgruppe misst am selben Ort denselben Anstieg](/quellen/scripps-co2-mlo/#parallelmessung). Beide Gruppen nutzen eigene Geräte und eigene Referenzgase. Messstationen auf allen Kontinenten bestätigen die Werte.

CO₂ ist ein kleiner Teil der Luft, hält aber Wärmestrahlung zurück. Sein Anteil ist seit der Industrialisierung um über die Hälfte gestiegen. Messungen am Boden zeigen die zusätzliche Wärmestrahlung.

**Quellen und Rohdaten:** [CO₂-Messung am Mauna Loa (NOAA)](/quellen/noaa-gml-co2-mlo/), [CO₂-Messung am Mauna Loa (Scripps, Keeling-Kurve)](/quellen/scripps-co2-mlo/), [Treibhausgas-Index AGGI (NOAA)](/quellen/noaa-aggi/), [Direkte Messung der Wärmewirkung von CO₂ am Boden (Feldman et al. 2015)](/quellen/feldman-2015/), [CO₂ aus antarktischen Eisbohrkernen, 800 000 Jahre (Komposit Bereiter et al. 2015)](/quellen/epica-bereiter-800kyr-co2/)

---

### Die heutige Erwärmung ist schneller als frühere globale Klimawechsel

`klima-gab-es-schon-immer` · `/behauptungen/klimawandel-gab-es-schon-immer/` · Bereich `eiszeiten-milankovic` · Vertrauen HOCH

> **Häufige Behauptung:** «Das Klima hat sich auf der Erde schon immer gewandelt.»

**Kurzantwort:** Frühere Klimawechsel hatten natürliche Auslöser und dauerten meist Jahrtausende. [Die heutige Erwärmung lässt sich nur mit menschlichen Treibhausgasen erklären](/quellen/ipcc-ar6-wg1/#mensch-hauptursache).

**Hauptgrafik:** `klimageschichte-800k` (proxy-rekonstruktion, messung; Fehlerband: ja)

**Was daran stimmt**

Das Klima der Erde schwankt seit Millionen Jahren stark. [In den letzten 800 000 Jahren gab es acht Wechsel zwischen Eiszeit und Warmzeit](/quellen/epica-jouzel-800kyr-temp/#eiszeitzyklen). Auslöser waren natürliche Ursachen. Dazu gehören kleine Änderungen der Erdbahn, Vulkanausbrüche und eine schwankende Sonne.

**Wo der Fehlschluss liegt** – *Falscher Massstab* (Falsche Ursache)

Das Argument schliesst von früheren natürlichen Ursachen auf heute. Das ist ein Fehlschluss. Natürliche Waldbrände beweisen auch nicht, dass es keine Brandstiftung gibt. Zudem zählt das Tempo. [Am Ende der letzten Eiszeit stieg CO₂ um rund 1 bis 2 ppm pro Jahrhundert](/quellen/epica-bereiter-800kyr-co2/#anstieg-deglaziation). [Heute liegt der Wert über 52 Prozent über dem vorindustriellen Stand](/quellen/noaa-gml-co2-mlo/#anstieg-seit-vorindustriell). Dieser Anstieg geschah in rund 170 Jahren. [Über fast zwei Jahrtausende kühlte die Erde leicht ab, seit dem späten 19. Jahrhundert steigt sie steil an](/quellen/pages2k-neukom-2019/#ensemble-2000-jahre). Natürliche Einflüsse allein ergeben keinen solchen Anstieg.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert sind die Eiszeitzyklen und der schnelle Anstieg seit 1850. Unsicherer sind Werte vor der Thermometer-Zeit. [Vor dem Jahr 1000 gibt es weniger Archive, deshalb wird das Band breiter](/quellen/pages2k-neukom-2019/#unsicherheit-vor-1000). [Für das Holozän nennen Synthesen ein Maximum von etwa +0,5 bis +0,7 °C, andere Verfahren einen sanfteren Verlauf](/quellen/kaufman-temp12k-2020/#holozaen-band).

**Was man hier leicht falsch versteht**

- Die Zeitachse ist in Abschnitte geteilt. Links stehen 780 000 Jahre auf gleich viel Platz wie rechts rund 70 Jahre. Der Knopf «800 000 Jahre (streng linear)» zeigt die echte Zeit: Der heutige Anstieg wird dann zu einer senkrechten Linie.
- Die Antarktis-Kurve unten hat eine eigene Achse. Die Antarktis schwankt etwa doppelt so stark wie die ganze Erde. Die Werte lassen sich nicht direkt mit der globalen Temperatur vergleichen.
- Vor 1850 stammen die Werte aus Naturarchiven wie Eis und Baumringen. Diese Archive glätten einzelne Jahre. Ab 1850 stammen sie von Thermometern. Beide Reihen werden getrennt gezeigt und überlappen sich zur Kontrolle.

**Häufige Nachfragen**

- *Sind Eisbohrkerne nicht zu ungenau?* Eisbohrkerne glätten einzelne Jahre, weil Luftblasen erst langsam eingeschlossen werden. Diese Unschärfe ist bekannt und erscheint in der Grafik als Band. [Für 1958 bis 1978 überlappen Eiskern und direkte Luftmessung zur Kontrolle](/quellen/epica-bereiter-800kyr-co2/#ueberlappung-1958-1978).
- *Gab es nicht auch früher schnelle Sprünge?* Ja, am Ende der letzten Eiszeit gab es schnelle Sprünge. Diese Sprünge betrafen aber vor allem den Nordatlantik. Ausgelöst wurden sie durch Umverteilung von Wärme im Meer. Weltweit gleichzeitig und so schnell wie heute stieg die Temperatur dabei nicht.

Das Klima hat sich schon immer gewandelt, meist über Jahrtausende. Die heutige Erwärmung ist viel schneller und passt zum gemessenen Anstieg der Treibhausgase.

**Quellen und Rohdaten:** [CO₂ aus antarktischen Eisbohrkernen, 800 000 Jahre (Komposit Bereiter et al. 2015)](/quellen/epica-bereiter-800kyr-co2/), [Antarktis-Temperatur aus dem EPICA-Dome-C-Eis (Jouzel et al. 2007)](/quellen/epica-jouzel-800kyr-temp/), [Globale Temperatur der letzten 2 000 Jahre (PAGES 2k 2019)](/quellen/pages2k-neukom-2019/), [Globale Temperatur der letzten 12 000 Jahre (Temperature 12k, Kaufman et al. 2020)](/quellen/kaufman-temp12k-2020/), [CO₂-Messung am Mauna Loa (NOAA)](/quellen/noaa-gml-co2-mlo/), [Globale Oberflächentemperatur HadCRUT5 (Met Office / CRU)](/quellen/hadcrut-5-2-0-0/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 1 (2021)](/quellen/ipcc-ar6-wg1/)

---

### CO₂ verstärkte die Erwärmung am Ende der Eiszeiten

`co2-folgt-temperatur` · `/behauptungen/co2-folgt-temperatur/` · Bereich `eiszeiten-milankovic` · Vertrauen HOCH

> **Häufige Behauptung:** «In der Erdgeschichte stieg zuerst die Temperatur und erst danach das CO₂ – also verursacht CO₂ keine Erwärmung.»

**Kurzantwort:** Die Erdbahn löste am Ende der Eiszeiten eine erste Erwärmung aus. [Global gesehen folgte der grösste Teil der Erwärmung erst nach dem CO₂-Anstieg](/quellen/shakun-2012/#co2-vor-globaler-erwaermung).

**Hauptgrafik:** `klimageschichte-800k` (proxy-rekonstruktion, messung; Fehlerband: ja)

**Was daran stimmt**

Am Ende früherer Eiszeiten änderte sich zuerst die Bahn der Erde um die Sonne leicht. Das erwärmte vor allem die Polargebiete. Die Ozeane gaben danach CO₂ ab. In der Antarktis folgte der CO₂-Anstieg der Erwärmung deshalb anfangs mit Verzögerung.

**Wo der Fehlschluss liegt** – *Einbahnstrassen-Denken* (Wechselwirkung ausgeblendet)

Das Argument erlaubt nur eine Richtung: Wärme erzeugt CO₂. Beide Richtungen wirken aber zugleich. Wärme setzt CO₂ aus dem Meer frei, und dieses CO₂ erwärmt die Erde weiter. [In der Klimageschichte wirkte CO₂ als Rückkopplung, die Erwärmung verstärkte](/quellen/ipcc-ar6-wg1/#paleo-co2-rueckkopplung). Die Reihenfolge hängt zudem vom Ort ab. Die Antarktis erwärmte sich früh. [Global stieg CO₂ vor über 90 Prozent der Erwärmung](/quellen/shakun-2012/#co2-vor-globaler-erwaermung). [Auch in der Antarktis schrumpft der Verzug mit besserer Datierung auf unter etwa 200 Jahre](/quellen/parrenin-2013/#verzug-klein). Heute ist der Ablauf umgekehrt: Der Mensch setzt das CO₂ direkt frei.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist: CO₂ und Temperatur stiegen am Ende der Eiszeiten gemeinsam, und CO₂ verstärkte die Erwärmung. Unsicher ist der genaue zeitliche Abstand. Das Alter von Luft und Eis im Bohrkern unterscheidet sich und muss berechnet werden. [Neuere Datierungen nennen weniger als etwa 200 Jahre statt rund 800](/quellen/parrenin-2013/#verzug-klein).

**Was man hier leicht falsch versteht**

- Die Zeitachse ist in Abschnitte geteilt. Links stehen 780 000 Jahre auf gleich viel Platz wie rechts rund 70 Jahre. Der Knopf «800 000 Jahre (streng linear)» zeigt die echte Zeit: Der heutige Anstieg wird dann zu einer senkrechten Linie.
- Die Antarktis-Kurve unten hat eine eigene Achse. Die Antarktis schwankt etwa doppelt so stark wie die ganze Erde. Die Werte lassen sich nicht direkt mit der globalen Temperatur vergleichen.
- Vor 1850 stammen die Werte aus Naturarchiven wie Eis und Baumringen. Diese Archive glätten einzelne Jahre. Ab 1850 stammen sie von Thermometern. Beide Reihen werden getrennt gezeigt und überlappen sich zur Kontrolle.

**Häufige Nachfragen**

- *Kommt der heutige CO₂-Anstieg nicht einfach aus wärmeren Meeren?* Nein. Die Ozeane nehmen heute netto CO₂ auf, sie geben keines ab. [Ozeane und Land nehmen zusammen rund die Hälfte der menschlichen Emissionen auf](/quellen/friedlingstein-2025-gcb2024/#senken-haelfte). Wären die Meere die Quelle, müsste ihr CO₂-Gehalt sinken. Er steigt aber.
- *Warum zeigt die Grafik eine eigene Antarktis-Kurve?* Die Antarktis-Daten stammen aus einem Eisbohrkern an einem Ort. [Die Antarktis reagiert etwa doppelt so stark wie das globale Mittel](/quellen/epica-jouzel-800kyr-temp/#polare-verstaerkung). Deshalb steht die Kurve auf einer eigenen Achse und wird nicht mit der Welttemperatur vermischt.

Am Ende der Eiszeiten setzte Wärme CO₂ frei, und CO₂ verstärkte die Erwärmung weltweit. Heute stammt das zusätzliche CO₂ aus Kohle, Öl und Gas.

**Quellen und Rohdaten:** [CO₂ aus antarktischen Eisbohrkernen, 800 000 Jahre (Komposit Bereiter et al. 2015)](/quellen/epica-bereiter-800kyr-co2/), [Antarktis-Temperatur aus dem EPICA-Dome-C-Eis (Jouzel et al. 2007)](/quellen/epica-jouzel-800kyr-temp/), [CO₂ und globale Temperatur am Ende der letzten Eiszeit (Shakun et al. 2012)](/quellen/shakun-2012/), [Gleichzeitigkeit von CO₂ und Antarktis-Temperatur (Parrenin et al. 2013)](/quellen/parrenin-2013/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 1 (2021)](/quellen/ipcc-ar6-wg1/), [Globales Kohlenstoffbudget 2024 (Friedlingstein et al. 2025)](/quellen/friedlingstein-2025-gcb2024/)

---

### Der Mensch verursacht den gesamten Anstieg des CO₂

`co2-mensch-anteil-winzig` · `/behauptungen/co2-mensch-anteil-winzig/` · Bereich `isotopen-kohlenstoffbudget` · Vertrauen HOCH

> **Häufige Behauptung:** «Der Mensch verursacht nur etwa 3 bis 4 Prozent des gesamten CO₂-Ausstosses – der Rest ist Natur.»

**Kurzantwort:** Die Natur gibt viel CO₂ ab, nimmt aber noch etwas mehr wieder auf. [Ozeane und Land schlucken rund die Hälfte der menschlichen Emissionen](/quellen/friedlingstein-2025-gcb2024/#senken-haelfte).

**Hauptgrafik:** `kohlenstoff-fingerabdruck` (messung; Fehlerband: ja)

**Was daran stimmt**

Pflanzen, Böden und Ozeane tauschen jedes Jahr riesige Mengen CO₂ mit der Luft aus. Diese natürlichen Flüsse sind viel grösser als die Emissionen des Menschen. Wer nur auf die Abgabe schaut, findet für den Menschen tatsächlich einen kleinen Anteil.

**Wo der Fehlschluss liegt** – *Halbe Rechnung* (Bruttofluss mit Nettobilanz verwechselt)

Das Argument zählt nur die Ausgaben und vergisst die Einnahmen. Ein Vergleich hilft: Ein Badewannenhahn und ein Abfluss können sich die Waage halten. Ein zusätzlicher kleiner Strahl lässt die Wanne trotzdem steigen. Die Natur nimmt jedes Jahr etwas mehr CO₂ auf, als sie abgibt. [Fossile Brennstoffe lieferten 2024 rund 37,4 Milliarden Tonnen CO₂ zusätzlich](/quellen/friedlingstein-2025-gcb2024/#fossil-2024). [Ozeane und Landpflanzen nehmen etwa die Hälfte davon auf, der Rest bleibt in der Luft](/quellen/gcb-2025-global-budget/#senken). Die Herkunft ist messbar. [Der Sauerstoff in der Luft nimmt ab, wie es bei Verbrennung zu erwarten ist](/quellen/scripps-o2-mlo/#o2-abnahme). [Zugleich sinkt der Anteil von Kohlenstoff-13](/quellen/noaa-sil-d13c-mlo/#d13c-abnahme), typisch für fossile Quellen.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist die Herkunft des zusätzlichen CO₂ aus fossilen Quellen und Landnutzung. Gesichert ist auch, dass die Natur derzeit netto CO₂ aufnimmt. Unsicher sind die genauen Grössen der Senken in einzelnen Jahren. Die Aufnahme durch Pflanzen schwankt mit Dürren und Bränden um einige Milliarden Tonnen.

**Was man hier leicht falsch versteht**

- Die drei Teilgrafiken haben verschiedene Einheiten und eigene Achsen. Wichtig ist die Richtung: CO₂ steigt, Sauerstoff und Kohlenstoff-13 sinken.
- Eine sinkende Kurve bei Sauerstoff heisst nicht, dass die Luft knapp wird. Der Rückgang ist winzig, aber genau messbar.
- Die Balken unten zeigen Netto-Flüsse. Die grossen natürlichen Flüsse hin und zurück gleichen sich fast aus. Sichtbar bleibt nur, was netto hinzukommt.

**Häufige Nachfragen**

- *Woher weiss man, dass das CO₂ nicht aus dem Meer stammt?* Fossiler Kohlenstoff hat eine eigene Signatur. Er enthält weniger Kohlenstoff-13. [Genau dieser Anteil sinkt in der Luft](/quellen/noaa-sil-d13c-mlo/#d13c-abnahme). Zugleich sinkt der Sauerstoff, weil Verbrennung ihn verbraucht. Ein ausgasendes Meer würde keinen Sauerstoff verbrauchen.
- *Spielen Vulkane keine Rolle?* Vulkane stossen CO₂ aus, aber viel weniger als der Mensch. [Auch Vulkane würden den Rückgang des Sauerstoffs nicht erklären](/quellen/scripps-o2-mlo/#o2-abnahme). Ausserdem stossen Vulkane seit Jahrzehnten etwa gleich viel aus, während der CO₂-Gehalt der Luft stetig steigt. Die Seite zu Vulkanen folgt in Phase 2.
- *Wie viel CO₂ bleibt pro Jahr in der Luft?* Etwa die Hälfte der menschlichen Emissionen bleibt in der Luft. [Die andere Hälfte nehmen Ozeane und Landpflanzen auf](/quellen/gcb-2025-global-budget/#senken). Deshalb steigt der CO₂-Gehalt jedes Jahr weiter. [Am Mauna Loa liegt er heute über 52 Prozent über dem vorindustriellen Wert](/quellen/noaa-gml-co2-mlo/#anstieg-seit-vorindustriell).

Die Natur nimmt netto CO₂ auf und gleicht den menschlichen Zusatz nur zur Hälfte aus. Der Rest sammelt sich in der Luft. Isotope und Sauerstoff zeigen die fossile Herkunft.

**Quellen und Rohdaten:** [Globales Kohlenstoffbudget 2024 (Friedlingstein et al. 2025)](/quellen/friedlingstein-2025-gcb2024/), [Globales Kohlenstoffbudget 2025 (Global Carbon Project)](/quellen/gcb-2025-global-budget/), [Sauerstoff-Messung am Mauna Loa (Scripps)](/quellen/scripps-o2-mlo/), [Kohlenstoff-13 im CO₂ am Mauna Loa (NOAA/INSTAAR)](/quellen/noaa-sil-d13c-mlo/), [CO₂-Messung am Mauna Loa (NOAA)](/quellen/noaa-gml-co2-mlo/)

---

### Viele kleine Länder verursachen zusammen einen grossen Teil

`deutschland-nur-zwei-prozent` · `/behauptungen/nur-zwei-prozent/` · Bereich `isotopen-kohlenstoffbudget` · Vertrauen HOCH

> **Häufige Behauptung:** «Die Schweiz verursacht unter 2 Prozent der weltweiten Emissionen – unser Klimaschutz bringt nichts.»

**Kurzantwort:** Einzeln haben fast alle Länder kleine Anteile, zusammen einen grossen Teil. [Der konsumbasierte Fussabdruck der Schweiz ist deutlich grösser als die Emissionen im Inland](/quellen/bfs-bafu-thg-fussabdruck-ch/#fussabdruck-vs-inland).

**Hauptgrafik:** `emissionen-laender-perspektiven` (messung, modell; Fehlerband: ja)

**Was daran stimmt**

Der Anteil einzelner Länder an den Weltemissionen ist klein. [Die Schweiz und Österreich liegen je deutlich unter 0,2 Prozent, Deutschland bei rund 1,2 Prozent](/quellen/friedlingstein-2025-gcb2024/#laenderanteile). Ein einzelnes kleines Land ändert das Weltklima tatsächlich nicht allein. Diese Beobachtung ist richtig.

**Wo der Fehlschluss liegt** – *Salami-Taktik* (Verantwortung aufgeteilt)

Das Argument teilt die Welt in viele kleine Stücke. Dann wirkt jedes Stück unbedeutend. Zusammen ergeben die vielen kleinen Anteile aber einen grossen Teil der Weltemissionen. [Für jedes Land liegen Jahresreihen vor, aus denen sich diese Summe berechnen lässt](/quellen/gcb-2025-national-fossil/#laenderreihen). Zudem hängt der Anteil vom Blickwinkel ab. [Jahresanteil, pro Kopf, historisch und konsumbasiert ergeben sehr verschiedene Bilder](/quellen/ipcc-ar6-wg3/#laenderverantwortung). Die Schweiz importiert viele Güter. [Der Schweizer Fussabdruck ist deshalb deutlich grösser als die Inlandsemissionen](/quellen/bfs-bafu-thg-fussabdruck-ch/#fussabdruck-vs-inland). Wer nur den Inlandsanteil zeigt, blendet diese Emissionen im Ausland aus. Wie gross ein Anteil wirkt, hängt also stark vom gewählten Massstab ab.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert sind die Inlandsemissionen der DACH-Länder und ihr kleiner Anteil am Welttotal. [Die Schweiz weist sie für 1990 bis 2024 im Inventar aus](/quellen/bafu-thg-inventar-ch/#inland-1990-2024). Unsicherer ist der Fussabdruck aus Importen, weil er mit einem Modell berechnet wird. Die Zahlen auf dieser Seite stammen aus dem Global Carbon Budget 2024. Nach dem Import der Ausgabe 2025 werden die Zahlen nachgeführt.

**Was man hier leicht falsch versteht**

- Ein kleiner Anteil eines Landes heisst nicht, dass er bedeutungslos ist. Viele kleine Anteile ergeben zusammen einen grossen Teil der Welt-Emissionen. Die zweite Ansicht zeigt diese Summe.
- Die Inlandsemissionen zählen nur, was im Land ausgestossen wird. Der Fussabdruck zählt auch, was für importierte Güter im Ausland entsteht.
- Die Fussabdruck-Reihe ist eine Modellrechnung aus Handelsdaten. Das Etikett «Modell» kennzeichnet sie.

**Häufige Nachfragen**

- *Ziehen andere Länder überhaupt mit?* Viele Länder haben ihre Emissionen bereits gesenkt. [2024 sanken die fossilen Emissionen der EU um 2,8 Prozent und jene der USA um 0,9 Prozent](/quellen/friedlingstein-2025-gcb2024/#china-2024). Frühe Nachfrage in Europa half zudem, Solartechnik weltweit günstiger zu machen.
- *Was zeigt die Grafik zur Länderperspektive?* Die Grafik zeigt denselben Sachverhalt aus vier Blickwinkeln. Dazu gehören der Jahresanteil, die Summe aller kleinen Länder, der Wert pro Kopf und der Fussabdruck der Schweiz. So wird sichtbar, wie stark die Antwort vom gewählten Massstab abhängt.
- *Bringt eine Tonne CO₂ weniger in der Schweiz überhaupt etwas?* Für die Erwärmung zählt die Summe aller Emissionen. Jede Tonne wirkt gleich, egal wo sie ausgestossen wird. Eine Tonne weniger in der Schweiz senkt die Summe genauso wie eine Tonne weniger in China. [Der Weltklimarat beschreibt die Verantwortung deshalb aus mehreren Blickwinkeln](/quellen/ipcc-ar6-wg3/#laenderverantwortung).

Ein kleiner Anteil heisst nicht keine Wirkung. Viele kleine Länder verursachen zusammen einen grossen Teil. Der Schweizer Fussabdruck liegt deutlich über den Inlandsemissionen.

**Quellen und Rohdaten:** [CO₂-Emissionen nach Ländern (Global Carbon Budget 2025)](/quellen/gcb-2025-national-fossil/), [Treibhausgas-Fussabdruck der Schweiz (BFS/BAFU)](/quellen/bfs-bafu-thg-fussabdruck-ch/), [Treibhausgasinventar der Schweiz (BAFU)](/quellen/bafu-thg-inventar-ch/), [Globales Kohlenstoffbudget 2024 (Friedlingstein et al. 2025)](/quellen/friedlingstein-2025-gcb2024/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 3 – Minderung (2022)](/quellen/ipcc-ar6-wg3/)

---

### China baut Kohle und zugleich am meisten Sonnen- und Windstrom

`china-baut-kohlekraftwerke` · `/behauptungen/china-baut-kohlekraftwerke/` · Bereich `isotopen-kohlenstoffbudget` · Vertrauen HOCH

> **Häufige Behauptung:** «Solange China und Indien ständig neue Kohlekraftwerke bauen, ist Klimaschutz bei uns sinnlos.»

**Kurzantwort:** China genehmigt weiterhin neue Kohlekraftwerke, oft als Reserve. [Zugleich wächst dort die Stromerzeugung aus Sonne und Wind seit Jahren stark](/quellen/ember-yearly-electricity/#china-indien-mix).

**Hauptgrafik:** `china-strom-mix` (messung; Fehlerband: ja)

**Was daran stimmt**

China ist der grösste CO₂-Emittent der Welt. [2024 stiess das Land rund 11,9 Milliarden Tonnen fossiles CO₂ aus; Indien legte um 3,7 Prozent zu](/quellen/friedlingstein-2025-gcb2024/#china-2024). China genehmigt weiterhin neue Kohlekraftwerke, oft als Reserve für Spitzenzeiten. Wer auf die Zahl der Genehmigungen schaut, sieht also eine echte Entwicklung.

**Wo der Fehlschluss liegt** – *Whataboutism* (Nur eine Seite gezeigt)

Das Argument lenkt den Blick auf andere Länder und zeigt dabei nur einen Teil des Bildes. Das nennt man Whataboutism. China baut nicht nur Kohlekraftwerke. [Die Stromerzeugung aus Sonne und Wind wächst dort seit Jahren stark](/quellen/ember-yearly-electricity/#china-indien-mix). [2024 stiegen Chinas fossile Emissionen nur noch um 0,1 Prozent](/quellen/friedlingstein-2025-gcb2024/#china-2024). Ein genehmigtes Kraftwerk läuft zudem nicht automatisch viel. Ein Teil der chinesischen Emissionen entsteht für Waren, die in Europa gekauft werden. [Der Fussabdruck der Schweiz liegt deshalb deutlich über den Inlandsemissionen](/quellen/bfs-bafu-thg-fussabdruck-ch/#fussabdruck-vs-inland). Andere Länder tragen also auch zu Emissionen in China bei.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert sind die Emissionen und der starke Ausbau von Sonne und Wind in China. Unsicher ist, wie lange neue Kohlekraftwerke laufen und wie stark sie ausgelastet werden. Die Zahlen auf dieser Seite stammen aus dem Global Carbon Budget 2024. Nach dem Import der Ausgabe 2025 werden die Zahlen nachgeführt.

**Was man hier leicht falsch versteht**

- Die Grafik zeigt erzeugten Strom, nicht gebaute oder genehmigte Kraftwerke. Ein genehmigtes Kohlekraftwerk kann als Reserve dienen und wenig laufen.
- Strom ist nur ein Teil der Emissionen eines Landes. Industrie, Verkehr und Heizen kommen hinzu.
- Die Fläche für Sonnenstrom wächst von einem tiefen Niveau aus. Ein steiler Anstieg heisst deshalb nicht, dass Kohle schon kleiner ist.

**Häufige Nachfragen**

- *Sind Chinas Gesamtemissionen nicht trotzdem riesig?* Ja. China hat aber auch rund 1,4 Milliarden Menschen. Pro Kopf und über die Geschichte betrachtet sieht das Bild anders aus. Die Grafik zur Länderperspektive zeigt diese Blickwinkel nebeneinander. [Je nach Massstab ergeben sich sehr verschiedene Anteile](/quellen/ipcc-ar6-wg3/#laenderverantwortung).
- *Und Indien?* Indiens Emissionen wachsen noch. [2024 lag das Plus bei 3,7 Prozent](/quellen/friedlingstein-2025-gcb2024/#china-2024). Pro Kopf liegt Indien aber weit unter Europa. Auch dort wächst Sonnenstrom; die Grafik lässt sich auf Indien umschalten.
- *Lohnt sich Klimaschutz bei uns, wenn China mehr ausstösst?* Jede eingesparte Tonne CO₂ senkt die weltweite Summe, unabhängig vom Ort. Zudem entsteht ein Teil der Emissionen in China für Waren, die in der Schweiz gekauft werden. [Der Schweizer Fussabdruck liegt deshalb über den Inlandsemissionen](/quellen/bfs-bafu-thg-fussabdruck-ch/#fussabdruck-vs-inland). Wer hier weniger verbraucht, senkt auch Emissionen im Ausland.

China baut Kohle und zugleich am meisten erneuerbare Energie. Sein Emissionswachstum hat sich stark verlangsamt. Ein Teil seiner Emissionen entsteht für Waren, die in Europa gekauft werden.

**Quellen und Rohdaten:** [Stromerzeugung nach Quellen weltweit (Ember)](/quellen/ember-yearly-electricity/), [Globales Kohlenstoffbudget 2024 (Friedlingstein et al. 2025)](/quellen/friedlingstein-2025-gcb2024/), [CO₂-Emissionen nach Ländern (Global Carbon Budget 2025)](/quellen/gcb-2025-national-fossil/), [Treibhausgas-Fussabdruck der Schweiz (BFS/BAFU)](/quellen/bfs-bafu-thg-fussabdruck-ch/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 3 – Minderung (2022)](/quellen/ipcc-ar6-wg3/)

---

### Die Sonne strahlt seit Jahrzehnten nicht stärker

`sonne-ist-schuld` · `/behauptungen/sonne-ist-schuld/` · Bereich `sonnenaktivitaet` · Vertrauen HOCH · von MITTEL auf HOCH hochgestuft (P3-Prüfung, 5+ unabhängige Primärdatensätze)

> **Häufige Behauptung:** «Die Sonne und kosmische Strahlung sind schuld an der Erwärmung, nicht der Mensch.»

**Kurzantwort:** Satelliten messen die Sonnenstrahlung seit über 40 Jahren. [Seit den 1970er-Jahren zeigt sie keinen steigenden Trend, nur den 11-Jahres-Zyklus](/quellen/noaa-ncei-tsi-cdr-v03/#kein-trend-seit-1970).

**Hauptgrafik:** `sonne-vs-temperatur` (messung; Fehlerband: ja)

**Was daran stimmt**

Die Sonne liefert fast die gesamte Energie für das Klima der Erde. Die Strahlung der Sonne schwankt in einem Zyklus von etwa 11 Jahren. In früheren Jahrhunderten trugen Schwankungen der Sonne zu leichten Temperaturänderungen bei. Die Frage nach der Sonne ist also berechtigt.

**Wo der Fehlschluss liegt** – *Falsche Ursache* (Widerspricht direkten Messungen)

Das Argument nennt eine mögliche Ursache, ohne sie an den Messdaten zu prüfen. [Die Sonnenstrahlung liegt bei rund 1 361 W/m² und schwankt im Zyklus nur wenig](/quellen/nasa-lasp-tsis1-tsi/#tsi-2018-2026). [Das Davoser Komposit bestätigt: keine Zunahme seit 1978](/quellen/pmod-tsi-zenodo-composite/#komposit-1978). Die Erde wurde im selben Zeitraum deutlich wärmer. Eine Ursache ohne Anstieg kann keinen Anstieg erklären. Ein zweiter Test kommt aus der Luft selbst. Eine stärkere Sonne würde alle Luftschichten erwärmen. [Gemessen wird aber eine Abkühlung der Stratosphäre bei wärmerer unterer Luft](/quellen/noaa-star-msu-v5-tlt/#tls-abkuehlung). Dieses Muster passt zu Treibhausgasen, die Wärme in der unteren Luft zurückhalten.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist: Die Sonnenstrahlung hat seit den 1970er-Jahren nicht zugenommen. Drei Auswertungen der Satellitendaten zeigen das. Unsicherer sind Werte vor der Satellitenzeit, weil sie aus Sonnenflecken abgeleitet werden. Offen ist auch, wie stark die Sonne regionale Wettermuster beeinflusst. Für den globalen Anstieg seit 1970 spielt das keine wesentliche Rolle.

**Was man hier leicht falsch versteht**

- Die beiden oberen Teilgrafiken haben eigene Achsen. Zwei Kurven nebeneinander beweisen für sich keinen Zusammenhang. Der Vergleich zeigt aber: Die Sonne hat keinen Aufwärtstrend.
- Die Sonnenachse beginnt nicht bei 0. Der Zyklus von 11 Jahren wirkt dadurch gross. Er beträgt weniger als ein Tausendstel der Strahlung.
- Unten kühlt die Stratosphäre ab, während die untere Luft wärmer wird. Eine stärkere Sonne würde beide Schichten erwärmen.

**Häufige Nachfragen**

- *Steuert die Sonne nicht über kosmische Strahlung die Wolken?* Diese Idee wurde geprüft. [Die kosmische Strahlung zeigt seit etwa 1960 keinen Trend, der die Erwärmung erklären könnte](/quellen/oulu-cosmic-rays-phi/#kein-trend). Laborversuche am CERN fanden zudem, dass der Effekt auf Wolken viel zu schwach ist.
- *Auch auf dem Mars wird es wärmer. Spricht das nicht für die Sonne?* Für den Mars gibt es keine lange, weltweite Temperaturreihe wie für die Erde. Örtliche Änderungen dort hängen mit Staubstürmen und der Marsbahn zusammen. [Die Sonnenstrahlung selbst ist seit 1978 nicht gestiegen](/quellen/pmod-tsi-zenodo-composite/#komposit-1978).
- *Hat die Sonne früher das Klima beeinflusst?* Ja. Schwankungen der Sonne trugen in früheren Jahrhunderten zu kleinen Temperaturänderungen bei. Der Einfluss der Sonne lässt sich aber mit Messungen beziffern. [Natürliche Einflüsse allein ergeben keinen Anstieg wie seit dem 19. Jahrhundert](/quellen/ipcc-ar6-wg1/#mensch-hauptursache). Für die heutige Erwärmung reicht die Sonne als Erklärung nicht.

Die Sonne treibt das Klima an, ist aber seit Jahrzehnten nicht stärker geworden. Die Erde erwärmt sich trotzdem, und die Stratosphäre kühlt ab. Beides passt zu Treibhausgasen.

**Quellen und Rohdaten:** [Sonnenstrahlung seit 1610 (NOAA Climate Data Record)](/quellen/noaa-ncei-tsi-cdr-v03/), [Sonnenstrahlung, Komposit aus Davos (PMOD/WRC)](/quellen/pmod-tsi-zenodo-composite/), [Sonnenstrahlung, Messung auf der ISS (TSIS-1)](/quellen/nasa-lasp-tsis1-tsi/), [Satelliten-Temperatur der Lufthülle (NOAA STAR, TLT und TLS)](/quellen/noaa-star-msu-v5-tlt/), [Globale Oberflächentemperatur HadCRUT5 (Met Office / CRU)](/quellen/hadcrut-5-2-0-0/), [Kosmische Strahlung, Neutronenmonitor Oulu](/quellen/oulu-cosmic-rays-phi/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 1 (2021)](/quellen/ipcc-ar6-wg1/)

---

### Die Ozeane speichern immer mehr Wärme

`ozeane-kuehlen-ab` · `/behauptungen/ozeane-kuehlen-ab/` · Bereich `ozeanwaerme` · Vertrauen HOCH

> **Häufige Behauptung:** «Die Ozeane nehmen gar keine Wärme auf – Messungen zeigen, dass sich die Meere abkühlen.»

**Kurzantwort:** Die scheinbare Abkühlung in frühen Bojendaten war ein behobener Sensorfehler. [Der Wärmeinhalt der Ozeane steigt seit Jahrzehnten ohne Pause](/quellen/noaa-ncei-ohc/#anstieg-0-2000m).

**Hauptgrafik:** `ozeanwaerme-0-2000m` (messung; Fehlerband: ja)

**Was daran stimmt**

Eine frühe Auswertung von Meeresdaten zeigte um 2006 kurzzeitig eine Abkühlung. Zudem schwankt die Temperatur an der Meeresoberfläche regional stark, etwa durch El Niño und Strömungen. Wer einzelne Regionen oder kurze Zeiträume betrachtet, findet auch kühlere Phasen.

**Wo der Fehlschluss liegt** – *Veralteter Datenstand* (Korrigierter Messfehler als Beweis)

Das Argument stützt sich auf einen Befund, den die Forschung längst korrigiert hat. Die Abkühlung um 2003 bis 2005 stammte von fehlerhaften Tiefensensoren einzelner Bojen und Sonden. Die Autoren korrigierten das 2007 selbst. Heute messen über 3 000 Argo-Bojen bis in 2 000 m Tiefe. [Der Wärmeinhalt der Ozeane steigt seither ohne Unterbruch](/quellen/noaa-ncei-ohc/#anstieg-0-2000m). [Eine zweite Auswertung aus China kommt zum selben Ergebnis](/quellen/iap-cas-ohc-v4-2/#anstieg-0-2000m). [Jährlich nehmen die Meere etwa das 18-Fache des menschlichen Energieverbrauchs an Wärme auf](/quellen/wmo-sogc-2025/#ozean-18-fach). Ein alter, längst korrigierter Messfehler kann diese Reihe nicht widerlegen.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der stetige Anstieg der Ozeanwärme seit 1955. [Vor dem Ausbau des Argo-Netzes ist der Standardfehler deutlich grösser als heute](/quellen/noaa-ncei-ohc/#fehler-frueh-breiter). Die Grafik zeigt dies als breiteres Band. Unsicher bleibt, wie viel Wärme in grösserer Tiefe unter 2 000 m gespeichert wird. Dort gibt es noch wenige Messungen.

**Was man hier leicht falsch versteht**

- Die Achse zeigt Energie in Joule, nicht Grad Celsius. Ein kleiner Temperaturanstieg im riesigen Ozean entspricht einer gewaltigen Wärmemenge.
- Die Werte sind Abweichungen vom Mittel 1955–2006. Der Nullpunkt ist eine Bezugslinie, kein «normaler» Zustand.
- Vor 2005 gab es weniger Messungen. Deshalb ist das Band dort breiter. Der Anstieg ist trotzdem in beiden Abschnitten klar zu sehen.

**Häufige Nachfragen**

- *Vor 2003 gab es kaum Argo-Bojen. Sind die alten Daten nicht geraten?* Die älteren Daten stammen von Schiffssonden. Diese Sonden sind ungenauer, aber die Werte sind nicht geraten. [Der grössere Fehler ist bekannt und wird als breiteres Band gezeigt](/quellen/noaa-ncei-ohc/#fehler-frueh-breiter). Seit dem Ausbau von Argo sind die Fehler stark geschrumpft.
- *Warum ist die Ozeanwärme so wichtig?* Wasser speichert viel mehr Wärme als Luft. Der grösste Teil der zusätzlichen Energie landet deshalb im Meer. [Das Energieungleichgewicht der Erde war so hoch wie noch nie in 65 Jahren Messung](/quellen/wmo-sogc-2025/#energieungleichgewicht). Die Ozeanwärme zeigt dieses Ungleichgewicht am direktesten.
- *Kühlt die Meeresoberfläche in manchen Jahren nicht doch ab?* Ja, an der Oberfläche schwankt die Temperatur stark, etwa nach El Niño. In solchen Jahren gibt das Meer Wärme an die Luft ab. Der Wärmeinhalt bis 2 000 m Tiefe zeigt aber die gesamte gespeicherte Wärme. [Dieser Wert steigt seit Jahrzehnten ohne Pause](/quellen/noaa-ncei-ohc/#anstieg-0-2000m).

Die Ozeane erwärmen sich seit Jahrzehnten ohne Pause. Die frühe Abkühlung war ein Messfehler und wurde rasch korrigiert. Heute messen Tausende Bojen den Anstieg.

**Quellen und Rohdaten:** [Wärmeinhalt der Ozeane (NOAA NCEI)](/quellen/noaa-ncei-ohc/), [Wärmeinhalt der Ozeane (IAP/CAS, China)](/quellen/iap-cas-ohc-v4-2/), [WMO: Zustand des globalen Klimas 2025 (erschienen 2026)](/quellen/wmo-sogc-2025/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 1 (2021)](/quellen/ipcc-ar6-wg1/)

---

### Die Antarktis verliert an Land seit Jahrzehnten Eis

`klima-antarktis-eis-waechst` · `/behauptungen/antarktis-eis-waechst/` · Bereich `meereis` · Vertrauen HOCH

> **Häufige Behauptung:** «Das Eis in der Antarktis nimmt zu – die Pole schmelzen gar nicht.»

**Kurzantwort:** Das schwimmende Meereis schwankt und ist zuletzt stark geschrumpft. [Der Eisschild an Land verliert seit 2002 netto Masse](/quellen/gfz-gravis-ice-sheets/#antarktis-verlust).

**Hauptgrafik:** `meereis-arktis-antarktis` (messung; Fehlerband: ja)

**Was daran stimmt**

Das Meereis rund um die Antarktis nahm über einige Jahrzehnte leicht zu. [Bis etwa 2014 wuchs es leicht, danach fiel es auf Tiefstwerte](/quellen/nsidc-sea-ice-index-v4/#antarktis-schwankung). In Teilen der Ostantarktis fällt zudem zeitweise mehr Schnee, weil wärmere Luft mehr Feuchtigkeit trägt.

**Wo der Fehlschluss liegt** – *Veralteter Datenstand* (Landeis und Meereis verwechselt)

Das Argument wirft zwei verschiedene Eisarten zusammen. Meereis ist gefrorenes Meerwasser und wenige Meter dick. Landeis liegt kilometerdick auf dem Kontinent. Für den Meeresspiegel zählt vor allem das Landeis. Satelliten messen dessen Masse über die Schwerkraft. [Der antarktische Eisschild verliert seit 2002 netto Masse](/quellen/gfz-gravis-ice-sheets/#antarktis-verlust). [Eine Zusammenführung aller Messmethoden zeigt für 1992 bis 2020 ebenfalls einen Nettoverlust](/quellen/imbie-ice-sheets/#netto-verlust-1992-2020). Auch die Meereis-Zunahme ist veraltet. [Eine europäische Auswertung bestätigt den jüngsten Rückgang](/quellen/eumetsat-osisaf-sea-ice-v3/#gegenprobe). Wer heute noch von wachsendem Eis spricht, stützt sich auf ältere Jahre und auf die falsche Eisart.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der Nettoverlust des antarktischen Landeises seit den 1990er-Jahren. Unsicher ist, warum das Meereis bis 2014 zunahm und danach so stark abfiel. Winde, Meeresströmungen und Wärme aus der Tiefe spielen zusammen. Die Forschung kann die Anteile noch nicht genau beziffern. Die Grafik zeigt diese Schwankung offen.

**Was man hier leicht falsch versteht**

- Meereis ist gefrorenes Meerwasser und schwimmt. Landeis liegt auf dem Kontinent. Wenn Meereis schmilzt, steigt der Meeresspiegel kaum; wenn Landeis abfliesst, schon.
- Das antarktische Meereis schwankt stark von Jahr zu Jahr. Ein einzelnes Jahr mit viel Eis sagt wenig über den Langzeittrend.
- Die Landeis-Kurve zeigt die Summe seit Messbeginn. Eine fallende Linie heisst: Jedes Jahr geht netto Eis verloren.

**Häufige Nachfragen**

- *Sagte eine NASA-Studie von 2015 nicht, die Antarktis gewinne Eis?* Eine einzelne Studie kam 2015 zu diesem Ergebnis. Die Studie widersprach anderen Messmethoden. [Die gemeinsame Auswertung aller Methoden zeigt einen Nettoverlust](/quellen/imbie-ice-sheets/#netto-verlust-1992-2020). Neuere Schwerefeld-Messungen bestätigen diesen Verlust. Einzelne Studien sind wichtig, doch belastbar wird ein Ergebnis erst, wenn mehrere Methoden übereinstimmen.
- *Und wie sieht es in der Arktis aus?* In der Arktis ist der Trend sehr deutlich. [Die Meereisfläche im September nimmt seit 1979 klar ab](/quellen/nsidc-sea-ice-index-v4/#arktis-september). Die Grafik lässt sich auf die Arktis umschalten. Dort schwankt das Eis zwar ebenfalls von Jahr zu Jahr, der Rückgang über Jahrzehnte ist aber klar erkennbar.
- *Warum fällt in der Ostantarktis mehr Schnee?* Wärmere Luft kann mehr Feuchtigkeit tragen. In Teilen der Ostantarktis fällt deshalb zeitweise mehr Schnee. Dieser Zuwachs gleicht den Verlust an den Rändern aber nicht aus. [Die gesamte Antarktis hat zwischen 1992 und 2020 netto Eis verloren](/quellen/imbie-ice-sheets/#netto-verlust-1992-2020).

Das Meereis der Antarktis schwankt stark und ist zuletzt geschrumpft. Der Eisschild an Land verliert seit Jahrzehnten netto Eis. Das lässt den Meeresspiegel steigen.

**Quellen und Rohdaten:** [Meereisausdehnung Arktis und Antarktis (NSIDC Sea Ice Index v4)](/quellen/nsidc-sea-ice-index-v4/), [Meereisausdehnung, europäische Auswertung (EUMETSAT OSI SAF)](/quellen/eumetsat-osisaf-sea-ice-v3/), [Eismasse der Antarktis und Grönlands aus Schwerefeld-Satelliten (GFZ GravIS)](/quellen/gfz-gravis-ice-sheets/), [Eisschild-Bilanz aus drei Satellitenverfahren (IMBIE)](/quellen/imbie-ice-sheets/)

---

### Schwindendes Meereis gefährdet die Zukunft der Eisbären

`eisbaeren-nehmen-zu` · `/behauptungen/eisbaeren-nehmen-zu/` · Bereich `meereis` · Vertrauen HOCH

> **Häufige Behauptung:** «Den Eisbären geht es gut – ihre Zahl hat seit den 1960er-Jahren sogar zugenommen.»

**Kurzantwort:** Mehrere Bestände erholten sich nach dem Jagdabkommen von 1973. [Bei hohen Emissionen gefährden längere eisfreie Zeiten fast alle Teilpopulationen bis 2100](/quellen/molnar-2020/#fastengrenzen).

**Hauptgrafik:** `meereis-arktis-antarktis` (messung; Fehlerband: ja)

**Was daran stimmt**

[Nach dem internationalen Schutzabkommen von 1973 erholten sich mehrere Bestände von der Überjagung](/quellen/iucn-pbsg-2024/#abkommen-1973). Einzelne Fotos kranker Tiere beweisen für sich allein keinen Trend. Für einige Regionen gibt es zudem gute Nachrichten über stabile Bestände. Diese Erholung ist ein echter Erfolg des Artenschutzes.

**Wo der Fehlschluss liegt** – *Falsche Ursache* (Jagderholung mit Klimasicherheit verwechselt)

Das Argument nimmt die Erholung nach dem Jagdverbot als Beweis, dass Eisverlust harmlos sei. Beides hat aber verschiedene Ursachen. Weniger Jagd lässt Bestände wachsen. Weniger Eis nimmt ihnen die Jagdfläche. Eisbären jagen Robben vom Meereis aus. [Die Meereisfläche der Arktis im September nimmt seit 1979 deutlich ab](/quellen/nsidc-sea-ice-index-v4/#arktis-september). [Es gibt 20 Teilpopulationen in sehr unterschiedlicher Lage; für mehrere fehlen verlässliche Zählungen](/quellen/iucn-pbsg-2024/#20-teilpopulationen). Eine Studie hat berechnet, wie lange Eisbären fasten können. [Bei hohen Emissionen werden die eisfreien Zeiten bis 2100 für fast alle Teilpopulationen zu lang](/quellen/molnar-2020/#fastengrenzen). Eine frühere Erholung schützt nicht vor diesem neuen Risiko.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der Rückgang des arktischen Sommer-Meereises seit 1979. Unsicher ist die heutige Gesamtzahl der Eisbären. Mehrere Teilpopulationen wurden nie verlässlich gezählt. Die Prognose bis 2100 beruht auf einem Modell und hängt stark von den künftigen Emissionen ab. Bei tieferen Emissionen bleiben mehr Gebiete bewohnbar.

**Was man hier leicht falsch versteht**

- Meereis ist gefrorenes Meerwasser und schwimmt. Landeis liegt auf dem Kontinent. Wenn Meereis schmilzt, steigt der Meeresspiegel kaum; wenn Landeis abfliesst, schon.
- Das antarktische Meereis schwankt stark von Jahr zu Jahr. Ein einzelnes Jahr mit viel Eis sagt wenig über den Langzeittrend.
- Die Landeis-Kurve zeigt die Summe seit Messbeginn. Eine fallende Linie heisst: Jedes Jahr geht netto Eis verloren.

**Häufige Nachfragen**

- *Haben Eisbären frühere Warmzeiten nicht auch überlebt?* Die Art hat frühere Warmzeiten überlebt, vermutlich in kleinen Rückzugsgebieten. Wie viele Tiere damals lebten, ist unbekannt. [Heute schrumpft das Sommer-Meereis der Arktis seit 1979 deutlich](/quellen/nsidc-sea-ice-index-v4/#arktis-september). Ob kleine Rückzugsgebiete heutige Bestände tragen, ist offen.
- *War das Foto vom verhungernden Eisbären gestellt?* Ein einzelnes Foto zeigt ein einzelnes Tier. Die Ursache seines Zustands lässt sich daraus nicht sicher ablesen. Aussagen über Bestände stützen sich deshalb auf Zählungen und Messungen. [Die IUCN-Fachgruppe bewertet dazu 20 Teilpopulationen einzeln](/quellen/iucn-pbsg-2024/#20-teilpopulationen).
- *Können Eisbären nicht an Land jagen?* An Land finden Eisbären kaum genug fettreiche Nahrung. Die wichtigste Beute sind Robben, die sie vom Eis aus jagen. Je länger das Eis fehlt, desto länger müssen die Tiere fasten. [Bei hohen Emissionen werden diese Fastenzeiten für fast alle Teilpopulationen zu lang](/quellen/molnar-2020/#fastengrenzen).

Das Jagdabkommen von 1973 half vielen Beständen. Heute ist der Rückgang des Meereises die grösste Gefahr. Er nimmt den Eisbären die Jagdfläche.

**Quellen und Rohdaten:** [IUCN: Statusbericht der Eisbären-Teilpopulationen (2024)](/quellen/iucn-pbsg-2024/), [Fastenzeit und Überleben der Eisbären (Molnár et al. 2020)](/quellen/molnar-2020/), [Meereisausdehnung Arktis und Antarktis (NSIDC Sea Ice Index v4)](/quellen/nsidc-sea-ice-index-v4/), [Meereisausdehnung, europäische Auswertung (EUMETSAT OSI SAF)](/quellen/eumetsat-osisaf-sea-ice-v3/)

---

### Das FCKW-Verbot hat die Ozonschicht nachweislich geschützt

`ozonloch-war-panikmache` · `/behauptungen/ozonloch-war-panikmache/` · Bereich `ozonloch-erfolgsgeschichte` · Vertrauen HOCH

> **Häufige Behauptung:** «Das Ozonloch war nur Panikmache – heute spricht niemand mehr davon, also war es gar nicht schlimm.»

**Kurzantwort:** Das Ozonloch macht heute weniger Angst, weil die Welt gehandelt hat. [Seit dem Montreal-Protokoll sinken Chlor und Brom aus FCKW, und die Ozonschicht erholt sich](/quellen/wmo-unep-ozon-2022/#montreal-wirkt).

**Hauptgrafik:** `ozon-fckw` (messung; Fehlerband: ja)

**Was daran stimmt**

Das Ozonloch steht heute viel seltener in den Schlagzeilen als in den 1980er- und 1990er-Jahren. Die damals befürchtete weitgehende Zerstörung der globalen Ozonschicht ist ausgeblieben. Wer nur auf die Medien schaut, kann deshalb den Eindruck bekommen, die Gefahr sei übertrieben worden.

**Wo der Fehlschluss liegt** – *Präventionsparadoxon* (Erfolgreiche Gegenmassnahme mit Fehlalarm verwechselt)

Hier wirkt ein bekanntes Muster: Wenn eine Warnung rechtzeitig zu Handeln führt, tritt der befürchtete Schaden nicht ein. Danach wirkt die Warnung übertrieben. Das nennt man Präventionsparadoxon. 1987 beschlossen die Staaten im Montreal-Protokoll gemeinsam den Ausstieg aus FCKW. [Die Konzentration von FCKW-11 und FCKW-12 sinkt seit ihrem Höchststand](/quellen/noaa-hats-cfc/#fckw-ruecklauf). [Das AGAGE-Netz bestätigt diesen Rückgang unabhängig](/quellen/agage-12box-halocarbons/#fckw-gegenprobe). [Ohne das Abkommen wären UV-Strahlung und Erwärmung deutlich stärker gestiegen](/quellen/wmo-unep-ozon-2022/#world-avoided). Die Gefahr war also echt. Gemeinsames Handeln hat sie gebremst. Dass heute weniger darüber berichtet wird, ist eine Folge dieses Erfolgs.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der Rückgang der FCKW und die beginnende Erholung der Ozonschicht. [Der Stand von 1980 wird etwa 2040 im globalen Mittel und 2066 über der Antarktis erreicht](/quellen/wmo-unep-ozon-2022/#erholung-2040-2066). Die genauen Jahre sind Modellwerte mit einer Spannweite von einigen Jahren. Diese Jahre hängen davon ab, ob alle Staaten das Verbot weiter einhalten.

**Was man hier leicht falsch versteht**

- Das Ozonloch öffnet sich jedes Jahr im Südfrühling neu. Ein grosses Ozonloch in einem einzelnen Jahr widerlegt die Erholung nicht.
- FCKW bleiben 50 bis über 100 Jahre in der Luft. Deshalb sinkt die obere Kurve langsam, obwohl die Produktion seit Jahrzehnten verboten ist.
- Die Erholung zeigt sich zuerst bei den Gasen oben und erst später beim Ozonloch unten.

**Häufige Nachfragen**

- *Warum hört man dann noch von hoher UV-Strahlung?* Die Erholung der Ozonschicht dauert Jahrzehnte. Zudem hängt die UV-Belastung im Sommer auch von Wolken und Sonnenstunden ab. Diese ändern sich in Europa teilweise mit dem Klimawandel. [Das Ozonloch über der Antarktis verschwindet erst um 2060 bis 2075](/quellen/bafu-ozonschicht-2022/#verschwinden-2060-2075).
- *Was hat das Ozonloch mit dem Klima zu tun?* FCKW zerstören nicht nur Ozon. FCKW sind auch starke Treibhausgase. [Das Montreal-Protokoll hat deshalb auch eine stärkere Erwärmung verhindert](/quellen/wmo-unep-ozon-2022/#world-avoided). Es gilt als Beispiel dafür, dass weltweite Abkommen messbar wirken können.
- *Wie schnell wirkte das Verbot?* Die Produktion der wichtigsten FCKW wurde schrittweise eingestellt. [Die FCKW-Konzentration in der Luft sinkt seit dem Höchststand](/quellen/noaa-hats-cfc/#fckw-ruecklauf). Weil FCKW lange in der Luft bleiben, folgt die Erholung der Ozonschicht mit Verzögerung. [Der Stand von 1980 wird über der Antarktis erst um 2066 erreicht](/quellen/wmo-unep-ozon-2022/#erholung-2040-2066).

Das Ozonloch war eine echte Gefahr. Das weltweite FCKW-Verbot hat sie gebremst. Messungen zeigen sinkende FCKW-Werte und eine langsame Erholung der Ozonschicht.

**Quellen und Rohdaten:** [FCKW-11 und FCKW-12 in der Luft (NOAA HATS)](/quellen/noaa-hats-cfc/), [FCKW und andere Spurengase (AGAGE, mit Jungfraujoch)](/quellen/agage-12box-halocarbons/), [Grösse des Ozonlochs über der Antarktis (NASA Ozone Watch)](/quellen/nasa-ozone-watch/), [Index der ozonschädlichen Gase (NOAA ODGI)](/quellen/noaa-odgi/), [WMO/UNEP: Wissenschaftlicher Bericht zum Ozonabbau 2022](/quellen/wmo-unep-ozon-2022/), [BAFU: Zustand der Ozonschicht](/quellen/bafu-ozonschicht-2022/)

---

### Die Ozonschicht erholt sich langsam, aber messbar

`ozonloch-schrumpft-nicht-verbot-nutzlos` · `/behauptungen/ozonloch-schrumpft-nicht/` · Bereich `ozonloch-erfolgsgeschichte` · Vertrauen HOCH

> **Häufige Behauptung:** «Das Ozonloch über der Antarktis ist immer noch riesig – das FCKW-Verbot hat gar nichts gebracht.»

**Kurzantwort:** FCKW bleiben Jahrzehnte in der Luft, und kalte Winter vergrössern das Ozonloch kurzfristig. [Seit etwa 2000 erholt sich die Ozonschicht messbar](/quellen/wmo-unep-ozon-2022/#montreal-wirkt).

**Hauptgrafik:** `ozon-fckw` (messung; Fehlerband: ja)

**Was daran stimmt**

Das Ozonloch über der Antarktis öffnet sich jedes Jahr im Südfrühling neu. [Seine Grösse schwankt von Jahr zu Jahr stark](/quellen/nasa-ozone-watch/#flaeche-1979-2025). In besonders kalten Jahren kann es vorübergehend wieder sehr gross ausfallen. Ein grosses Ozonloch in einem einzelnen Jahr ist also real.

**Wo der Fehlschluss liegt** – *Unmögliche Erwartung* (Jahresschwankung mit Langzeittrend verwechselt)

Das Argument erwartet eine schnelle Heilung und wertet jedes grosse Ozonloch als Scheitern. FCKW zerfallen aber sehr langsam. [FCKW bleiben 50 bis über 100 Jahre in der Luft](/quellen/bafu-ozonschicht-2022/#verschwinden-2060-2075). Ein Verbot wirkt deshalb erst über Jahrzehnte. Dazu kommen Schwankungen von Jahr zu Jahr. [Kalte Winter im Polarwirbel und der Ausbruch des Hunga Tonga können einzelne Jahre vergrössern](/quellen/wmo-unep-ozon-2022/#jahresschwankung). Der Langzeittrend zeigt in die andere Richtung. [Seit dem Höchststand ist ein Teil des Weges zurück zum Stand von 1980 geschafft](/quellen/noaa-odgi/#rueckgang-seit-hoechststand). Ein einzelnes Jahr sagt deshalb wenig über die Wirkung des Verbots.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der Rückgang der Ozon zerstörenden Gase seit den 1990er-Jahren. [Laut Prognose wird der Stand von 1980 über der Antarktis um 2066 wieder erreicht](/quellen/wmo-unep-ozon-2022/#erholung-2040-2066). Dieses Jahr ist ein Modellwert mit einer Spannweite von einigen Jahren. Er hängt von Vulkanen, Temperaturen in der Stratosphäre und der Einhaltung des Verbots ab.

**Was man hier leicht falsch versteht**

- Das Ozonloch öffnet sich jedes Jahr im Südfrühling neu. Ein grosses Ozonloch in einem einzelnen Jahr widerlegt die Erholung nicht.
- FCKW bleiben 50 bis über 100 Jahre in der Luft. Deshalb sinkt die obere Kurve langsam, obwohl die Produktion seit Jahrzehnten verboten ist.
- Die Erholung zeigt sich zuerst bei den Gasen oben und erst später beim Ozonloch unten.

**Häufige Nachfragen**

- *Wurden nicht neue FCKW-11-Emissionen entdeckt?* Ja. Das zeigt, wie gut das weltweite Messnetz arbeitet. [Die unerwarteten Emissionen wurden entdeckt und gingen danach wieder deutlich zurück](/quellen/wmo-unep-ozon-2022/#fckw-11-aufgedeckt). Behörden hatten die Quellen aufgespürt und kontrolliert. Ohne das Verbot und ohne Messnetz wären diese Emissionen vermutlich nie aufgefallen.
- *Warum dauert das so lange?* FCKW steigen langsam bis in die Stratosphäre auf. Dort zerstören sie über viele Jahre Ozon, bevor sie abgebaut werden. [Das Ozonloch verschwindet deshalb erst um 2060 bis 2075](/quellen/bafu-ozonschicht-2022/#verschwinden-2060-2075). Die Wirkung eines Verbots zeigt sich also erst nach Jahrzehnten.
- *Woran zeigt sich die Erholung schon heute?* Zuerst sinken die Gase, die Ozon zerstören. [Das AGAGE-Netz bestätigt diesen Rückgang unabhängig von NOAA](/quellen/agage-12box-halocarbons/#fckw-gegenprobe). Danach folgt die Ozonschicht selbst. [Seit etwa 2000 erholt sie sich messbar](/quellen/wmo-unep-ozon-2022/#montreal-wirkt). Das Ozonloch reagiert als Letztes.

Das Ozonloch schwankt von Jahr zu Jahr. Der Langzeittrend zeigt eine Erholung. Weil FCKW Jahrzehnte in der Luft bleiben, dauert die Heilung bis nach 2060.

**Quellen und Rohdaten:** [Grösse des Ozonlochs über der Antarktis (NASA Ozone Watch)](/quellen/nasa-ozone-watch/), [Index der ozonschädlichen Gase (NOAA ODGI)](/quellen/noaa-odgi/), [FCKW-11 und FCKW-12 in der Luft (NOAA HATS)](/quellen/noaa-hats-cfc/), [FCKW und andere Spurengase (AGAGE, mit Jungfraujoch)](/quellen/agage-12box-halocarbons/), [WMO/UNEP: Wissenschaftlicher Bericht zum Ozonabbau 2022](/quellen/wmo-unep-ozon-2022/), [BAFU: Zustand der Ozonschicht](/quellen/bafu-ozonschicht-2022/)

---

### Schweizer Gletscher verlieren heute in wenigen Jahren enorm viel Eis

`alpengletscher-waren-frueher-schon-klein` · `/behauptungen/alpengletscher-frueher-klein/` · Bereich `regional-dach-klima-gletscher` · Vertrauen HOCH

> **Häufige Behauptung:** «Die Alpengletscher waren zur Römerzeit und im Mittelalter schon viel kleiner – der heutige Rückgang ist normal.»

**Kurzantwort:** Gletscher wuchsen und schrumpften früher über Jahrhunderte. Heute geht es viel schneller. [Seit 2021 schrumpfte das Schweizer Gletschervolumen um fast 20 Prozent](/quellen/glamos-bericht-2026/#fast-20-prozent-seit-2021).

**Hauptgrafik:** `schweizer-gletscher` (messung; Fehlerband: ja)

**Was daran stimmt**

Einzelne Pässe und Gletscherzungen waren in früheren Warmphasen tatsächlich zeitweise kleiner als im 19. Jahrhundert. Das gilt etwa für Phasen vor mehreren tausend Jahren. Funde aus dem Eis wie Holz oder alte Gegenstände belegen solche eisfreien Zeiten.

**Wo der Fehlschluss liegt** – *Falscher Massstab* (Tempo und Ursache ausgeblendet)

Das Argument vergleicht nur die Grösse der Gletscher und blendet das Tempo aus. Frühere natürliche Rückgänge liefen über Jahrhunderte. Heute geht es um wenige Jahre. [Allein seit 2021 schrumpfte das Schweizer Gletschervolumen um fast 20 Prozent](/quellen/glamos-bericht-2026/#fast-20-prozent-seit-2021). [Der Verlust 2022 bis 2026 war mehr als doppelt so gross wie in jeder früheren 5-Jahres-Periode](/quellen/glamos-bericht-2026/#verlust-2022-2026-doppelt). [Auch Gletscher in Österreich und Deutschland verlieren seit Jahrzehnten Masse](/quellen/wgms-fog-2026/#alpen-massenbilanz). Die Ursache ist messbar. [Die Nullgradgrenze ist in der Schweiz um 200 bis 700 m gestiegen](/quellen/meteoschweiz-a-bis-z/#nullgradgrenze). Ein Römerfund unter dem Eis erklärt diese schnelle Veränderung nicht.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der starke Eisverlust seit 2000. [Es bleiben noch rund 42,6 km³ Eis, über 30 km³ weniger als im Jahr 2000](/quellen/glamos-bericht-2026/#42-6-km3). Unsicher ist, wie klein die Gletscher in früheren Warmphasen genau waren. Funde aus dem Eis zeigen einzelne Orte und Zeitpunkte, aber kein vollständiges Bild.

**Was man hier leicht falsch versteht**

- Die Balken zeigen, wie viel Eis ein Gletscher pro Jahr gewinnt oder verliert. Ein Balken unter null heisst Verlust. Die Einheit Meter Wasseräquivalent beschreibt eine Wasserschicht über der ganzen Gletscherfläche.
- Die Linie summiert alle Jahre. Ein einzelnes gutes Jahr mit viel Schnee ändert den Verlauf kaum.
- Gemessen werden einzelne Referenzgletscher. Der GLAMOS-Bericht rechnet daraus das Volumen aller Schweizer Gletscher hoch.

**Häufige Nachfragen**

- *Haben die Römer am Tsanfleuronpass nicht Münzen hinterlassen?* Funde am Pass zeigen, dass er zeitweise begehbar war. Laut Forschung vergletscherte er vor rund 2 000 Jahren wieder oder war ein Nebenübergang. Frühere eisfreie Phasen erklären nicht das heutige Tempo. [Der jüngste Verlust ist mehr als doppelt so gross wie in jeder früheren 5-Jahres-Periode](/quellen/glamos-bericht-2026/#verlust-2022-2026-doppelt).
- *Warum zeigt die Grafik WGMS-Daten und nicht GLAMOS?* Die Grafik nutzt die frei lizenzierten Daten des World Glacier Monitoring Service. Diese Daten enthalten auch die Schweizer Referenzgletscher. Die Zahlen im Text stammen aus dem GLAMOS-Bericht 2026. Sobald GLAMOS die Nutzung bestätigt, kann die Grafik direkt auf GLAMOS umstellen.
- *Wie viel Eis haben die Schweizer Gletscher noch?* [Es bleiben noch rund 42,6 km³ Eis, über 30 km³ weniger als im Jahr 2000](/quellen/glamos-bericht-2026/#42-6-km3). [Allein im Jahr 2025/2026 schrumpfte das Volumen um 5,5 Prozent](/quellen/glamos-bericht-2026/#fast-20-prozent-seit-2021). Bei diesem Tempo verschwinden kleinere Gletscher innerhalb weniger Jahrzehnte.

Gletscher schwankten schon früher, aber über Jahrhunderte. Heute verlieren die Schweizer Gletscher in wenigen Jahren fast ein Fünftel ihres Eises.

**Quellen und Rohdaten:** [Gletscherschwankungen weltweit (WGMS Fluctuations of Glaciers 2026)](/quellen/wgms-fog-2026/), [GLAMOS: Jahresbericht Schweizer Gletscher 2025/2026](/quellen/glamos-bericht-2026/), [Massenbilanz der Schweizer Gletscher (GLAMOS)](/quellen/glamos-massbalance/), [MeteoSchweiz: Wetter und Klima von A bis Z](/quellen/meteoschweiz-a-bis-z/)

---

### Die Schweiz erwärmt sich stärker als der weltweite Durchschnitt

`dach-erwaermt-sich-kaum` · `/behauptungen/dach-erwaermt-sich-kaum/` · Bereich `regional-dach-klima-gletscher` · Vertrauen HOCH

> **Häufige Behauptung:** «Bei uns in der Schweiz, in Deutschland und Österreich wird es kaum wärmer – die paar Zehntelgrad merkt man nicht.»

**Kurzantwort:** Land und Alpenraum erwärmen sich stärker als das globale Mittel. [Die Schweiz hat sich seit vorindustrieller Zeit bereits um über 2,0 °C erwärmt](/quellen/meteoschweiz-ch2025/#ueber-2-grad).

**Hauptgrafik:** `dach-temperatur` (messung; Fehlerband: ja)

**Was daran stimmt**

Sehr heisse Tage mit über 35 Grad gab es in Mitteleuropa auch im 19. und 20. Jahrhundert. Zudem schwanken die Jahresmittel einzelner Länder stärker als das globale Mittel. Ein kühles Jahr in der Schweiz oder in Österreich ist deshalb möglich und kein Widerspruch.

**Wo der Fehlschluss liegt** – *Rosinenpickerei* (Einzeltage statt Langzeittrend)

Das Argument nimmt einzelne heisse Tage aus der Vergangenheit und vergleicht sie mit dem Durchschnitt. Für das Klima zählt aber der Durchschnitt über viele Jahre. Hinzu kommt ein Missverständnis bei der Zahl. Das globale Mittel schliesst die Ozeane ein, die sich langsamer erwärmen. [Landflächen erwärmen sich stärker als das globale Mittel](/quellen/ipcc-ar6-wg1/#land-schneller). [Die Schweiz liegt bereits über 2,0 °C über dem vorindustriellen Stand](/quellen/meteoschweiz-ch2025/#ueber-2-grad). [In Deutschland liegen alle zehn wärmsten Jahre seit 1881 im 21. Jahrhundert](/quellen/uba-lufttemperatur-2026/#10-waermste-jahre). [Österreich verzeichnet neue Rekorde in seiner Messreihe seit 1767](/quellen/geosphere-klimabilanz-2026/#messreihe-1767). Ein Zehntelgrad im Weltmittel bedeutet im Alpenraum also deutlich mehr.

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist die Erwärmung in allen drei Ländern seit Messbeginn. Die genaue Zahl hängt vom Bezugszeitraum ab, weil die Messreihen unterschiedlich früh beginnen. Für die Zukunft geben Szenarien Spannweiten an, die vor allem von den weltweiten Emissionen abhängen. [Ein heutiges 50-Jahres-Hitzeereignis wird bei 1,5 Grad global 2,6-mal, bei 3 Grad 16,7-mal häufiger](/quellen/meteoschweiz-ch2025/#hitze-haeufiger).

**Was man hier leicht falsch versteht**

- Die Länderkurve steigt steiler als die globale Kurve. Das ist erwartet: Land erwärmt sich stärker als das Meer, und die Weltkurve schliesst die Ozeane ein.
- Die Bezugszeit ist je Land leicht verschieden, weil die Messreihen unterschiedlich früh beginnen. Der Untertitel nennt sie jeweils.
- Die Wiener Reihe ist eine einzelne Station. Diese Station steht für Österreich, bis ein Flächenmittel verfügbar ist.

**Häufige Nachfragen**

- *Warum soll es in der Schweiz schneller wärmer werden als weltweit?* Land erwärmt sich schneller als Wasser, und Wasser bedeckt rund 71 Prozent der Erde. Im Alpenraum schmelzen zudem Schnee und Eis. Der dunklere Boden nimmt dann mehr Sonnenlicht auf. [Die Nullgradgrenze stieg in der Schweiz bereits um 200 bis 700 m](/quellen/meteoschweiz-a-bis-z/#nullgradgrenze).
- *Was zeigt der Länder-Umschalter in der Grafik?* Der Umschalter zeigt die Messreihe der Schweiz, Deutschlands oder Österreichs. Zum Vergleich läuft immer die globale Kurve mit. Jedes Land hat einen eigenen Bezugszeitraum, weil die Messungen unterschiedlich früh beginnen. Er steht im Untertitel.

Der Alpenraum erwärmt sich deutlich stärker als die Welt im Durchschnitt. Die Schweiz liegt bereits über 2 °C über dem vorindustriellen Stand. Deutschland und Österreich messen neue Rekorde.

**Quellen und Rohdaten:** [Homogene Klimamessreihen der Schweiz (MeteoSchweiz, NBCN)](/quellen/meteoschweiz-ogd-nbcn/), [Temperatur-Gebietsmittel Deutschland (DWD)](/quellen/dwd-regional-averages-de/), [Lange Stationsreihen im Alpenraum (GeoSphere Austria, HISTALP)](/quellen/geosphere-histalp-at/), [Klimazukunft Schweiz CH2025 (MeteoSchweiz, 2025)](/quellen/meteoschweiz-ch2025/), [Umweltbundesamt: Trends der Lufttemperatur in Deutschland](/quellen/uba-lufttemperatur-2026/), [GeoSphere Austria: Klimabilanz August 2026](/quellen/geosphere-klimabilanz-2026/), [Globale Oberflächentemperatur HadCRUT5 (Met Office / CRU)](/quellen/hadcrut-5-2-0-0/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 1 (2021)](/quellen/ipcc-ar6-wg1/), [MeteoSchweiz: Wetter und Klima von A bis Z](/quellen/meteoschweiz-a-bis-z/)

---

### Klimaforschung berechnet Durchschnitte, nicht das Wetter eines Tages

`wettervorhersage-keine-woche` · `/behauptungen/wettervorhersage-keine-woche/` · Bereich `methoden-datenarten` · Vertrauen HOCH

> **Häufige Behauptung:** «Meteorologen können nicht einmal das Wetter für nächste Woche vorhersagen – wie wollen sie das Klima in 50 Jahren berechnen?»

**Kurzantwort:** Ob es an einem bestimmten Tag regnet, ist schwer vorherzusagen. Dass der Juli wärmer wird als der Januar, ist sicher. [Klima beschreibt solche langjährigen Durchschnitte](/quellen/meteoschweiz-a-bis-z/#wetter-vs-klima).

**Hauptgrafik:** `wetter-vs-klima` (messung; Fehlerband: ja)

**Was daran stimmt**

Das genaue Wetter an einem Ort lässt sich nur begrenzt vorhersagen. Ob es am 14. Juni um 15 Uhr in Zürich regnet, ist Tage im Voraus kaum zu sagen. Kleine Unterschiede am Anfang wachsen in der Atmosphäre schnell an. Das ist eine echte physikalische Grenze.

**Wo der Fehlschluss liegt** – *Kategorienfehler* (Einzelereignis mit Durchschnitt verwechselt)

Das Argument verwechselt zwei verschiedene Fragen. Die Wetterprognose fragt: Was passiert an einem bestimmten Tag? Die Klimaforschung fragt: Wie verändert sich der Durchschnitt über viele Jahre? [Klima ist die Statistik des Wetters über lange Zeiträume, meist 30 Jahre](/quellen/ipcc-ar6-wg1/#wetter-klima). Ein Vergleich hilft: Niemand weiss, ob am 15. Juli in zehn Jahren die Sonne scheint. Trotzdem ist sicher, dass der Juli wärmer wird als der Januar. [Dieser Jahresgang ist in jedem Jahr gleich, während das Jahresmittel steigt](/quellen/meteoschweiz-ogd-nbcn/#basel-monatswerte). Klimamodelle berechnen solche Durchschnitte aus der Energiebilanz der Erde. [14 von 17 früheren Projektionen trafen die gemessene Erwärmung](/quellen/hausfather-oldmodels-2020/#14-von-17).

**Was wir sicher wissen – und was unsicher bleibt**

Gesichert ist der Zusammenhang zwischen mehr Treibhausgasen und höheren Durchschnittstemperaturen. Unsicher bleibt, wie stark die Erwärmung genau ausfällt. Das hängt vor allem von künftigen Emissionen ab. Klimaprojektionen geben deshalb immer eine Spannweite an. Für einzelne Tage in ferner Zukunft gibt es keine Prognose und auch keinen Anspruch darauf.

**Was man hier leicht falsch versteht**

- Die graue Zickzacklinie zeigt einzelne Monate. Die Linie schwankt jedes Jahr zwischen Winter und Sommer. Das ist Wetter und Jahreszeit, kein Trend.
- Die rote Linie zeigt den Durchschnitt über 30 Jahre. Erst diese Linie zeigt das Klima, und sie steigt über die Jahrzehnte.
- Die Grafik zeigt eine einzelne Station in Basel. Weltweite Aussagen stützen sich auf Tausende Stationen an Land, Bojen im Meer und Satelliten.

**Häufige Nachfragen**

- *Ist das Klima nicht auch ein chaotisches System?* Das Wetter darin ist chaotisch. Die Grenzen, innerhalb derer es schwankt, sind aber stabil. Sonneneinstrahlung und Treibhausgase bestimmen diese Grenzen. Ein Vergleich: Ein einzelner Würfelwurf ist zufällig, der Durchschnitt vieler Würfe nicht.
- *Welche Datenarten nutzt die Klimaforschung?* Es gibt vier Datenarten: Messung, Rekonstruktion, Reanalyse und Modell. Die Methodikseite erklärt sie und zeigt, welche Quellen wirklich unabhängig sind. [ERA5 etwa liefert tägliche Werte seit 1940, die jüngsten Tage sind vorläufig](/quellen/era5-climate-pulse/#tageswerte).
- *Wie gut lagen frühere Klimaprognosen?* Frühere Klimaprognosen lassen sich heute mit den gemessenen Werten vergleichen. [14 von 17 Projektionen trafen die gemessene Erwärmungsrate innerhalb der Unsicherheit oder nach Korrektur der Antriebe](/quellen/hausfather-oldmodels-2020/#14-von-17). Wo Prognosen abwichen, lag es oft an falsch angenommenen Emissionen.

Wetter lässt sich nur wenige Tage im Voraus berechnen. Klima beschreibt Durchschnitte über Jahrzehnte. Diese lassen sich aus der Energiebilanz der Erde verlässlich abschätzen.

**Quellen und Rohdaten:** [Homogene Klimamessreihen der Schweiz (MeteoSchweiz, NBCN)](/quellen/meteoschweiz-ogd-nbcn/), [Weltklimarat IPCC: Sechster Sachstandsbericht, Teil 1 (2021)](/quellen/ipcc-ar6-wg1/), [MeteoSchweiz: Wetter und Klima von A bis Z](/quellen/meteoschweiz-a-bis-z/), [Frühere Klimamodelle im Vergleich mit Messungen (Hausfather et al. 2020)](/quellen/hausfather-oldmodels-2020/), [Globale Lufttemperatur täglich (ERA5, Copernicus Climate Pulse)](/quellen/era5-climate-pulse/)

---
