---
projekt: antischwurb
rolle: P0 (Projektleiter:in)
dokument: research/00-status.md
stand: 2026-11-28
phase: P10 vorgezogen geliefert (E-035) – wartet auf P0-Abnahme – danach MVP-Bau M0 (0 offene Fragen)
---

# Projektstatus & Prüfbericht „antischwurb“

## 1. Gesamtübersicht aller Agents (P1–P10)

| Runde | Agent | Status | Ergebnisdatei(en) | Mängel / Auflagen | Nächste Schritte |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **P1 Themen** | **Abgenommen (mit Übergabeauflagen)** | `research/01-themen.md`, `research/01-themen.yaml` *(abgelegt)* | Kleine YAML-Lücke (`datenart`, `vertrauen`, `risiko_flag` fehlen als YAML-Felder); alle URLs durch P3 geprüft | Erledigt |
| 1 / 1b | **P2 / P2b Behauptungen** | **Abgenommen (Korrekturrunde 1/2 bestanden)** | `research/02-behauptungen.md`, `research/02-behauptungen.yaml` *(46 Behauptungen, valide YAML)* | 5 vorläufige `MITTEL`-Einträge durch P3 auf `HOCH` abgesichert (+ 1 bedingt, 1 bleibt `MITTEL`) – durch `P8` übernommen | Erledigt |
| 2 | **P3 Datenquellen** | **Abgenommen (0 Mängel; Hinweise `W-09`, `W-10`)** | `research/03-datenquellen.md`, `research/03-datenquellen.yaml` *(78 Datensätze, valide YAML)* | 70/78 live verifiziert, 8 `[UNGEPRÜFT]` begründet; alle 10 MVP-Bereiche + `methoden-datenarten` mit 2–18 geprüften Datensätzen belegt | Übergabe an Bau / `P10` & `P9` |
| 2 | **P4 Proxys** | **Abgenommen (mit Übergabeauflagen)** | `research/04-proxys.md`, `research/04-proxys.yaml` *(12 Einträge, valide YAML)* | 5-Segment-Achse (`S1–S5`) + Law-Dome-Brücke (`W-09`) an `P6`/`P8` übergeben; `F-11`/`F-12` entschieden (`E-023`/`E-024`) | Erledigt |
| 2 | **P5 Kommunikation** | **Abgenommen (`W-07`/`W-08` gelöst)** | `research/05-kommunikation.md`, `research/05-kommunikation.yaml` *(valide YAML, von `P8` nach `E-027` ergänzt)* | `Skeptiker:innen`/`Leser:innen` in `05-kommunikation.md` bereinigt; `05-kommunikation.yaml` um `gender_sonderzeichen_muster` + `anrede_verboten` erweitert (**`rules/05-kommunikation.yaml` im Repo `SeTi100/antischwurb` nachziehen!**) | Übernahme in `ci.yml` / Repo |
| 3 | **P7 Recht** | **Abgenommen (0 inhaltliche Mängel; 78/78 Datensätze geprüft)** | `research/07-recht.md` *(inkl. YAML-Lizenzmatrix)* | `62× mirror_erlaubt: ja` (inkl. `era5-climate-pulse`), `16× fallback`; `8× [FACHPERSON]`; `MIT` + `CC-BY-4.0` (`E-021`); DPA & Analytics aus (`E-022`); `F-21`/`F-22` entschieden (`E-029`/`E-030`) | Übergabe an **`P10` / Bau & `P9`** |
| 3 | **P6 Technik (2. Lauf)** | **Abgenommen (2. Lauf bestanden; 3 kleine Übergabeauflagen an `P10`/Bau)** | `research/06-technik.md` *(inkl. YAML-Spezifikation)* | 0 kritische Mängel; `W-07`/`W-10`/`W-11` & PWA gelöst (`public/sw.js`). Übergabeauflagen an Bau/`P10`: (1) `W-09` NOAA-17975-Composite inkl. Law Dome + Build-Test `1958–1978`, (2) 3× `[UNGEPRÜFT]` als M0-/Phase-2-Check, (3) `bfe-ogd35-elektrizitaet-monat`, (4) Zod-Feld `quellentyp` + `datenart: null` (`A-P8-03`) | Übergabe an **`P10` / Bau** |
| 4 | **P8 Architektur** | **Abgenommen (0 kritische Mängel; `19/19` Seiten, `148/148` cites, `0` Linter-Fehler)** | `research/08-architektur.md`, `research/08-seiten.yaml` *(valide YAML)* | 0 kritische Mängel; `A-P8-01..08` abgenommen; `54` Sätze mit sekundären Zahlen in Kap. 8.3 als `P9`-Prüfliste; `GCB-2024`-Textzahlen nach November-Import `GCB 2025` nachführen; `rules/05-kommunikation.yaml` im Repo `SeTi100/antischwurb` nachziehen | Übergabe an **`P10` / Bau** & später **`P9`** |
| – | **P0 Prüfung 4** | **Abgeschlossen (`P8` abgenommen; `E-032` Ablauf-Umstellung erfasst)** | `00-entscheidungen.md`, `00-offene-fragen.md`, `00-status.md` | Alle Zahlen, `19/19` Seiten, `148/148` `cite`-Links, `60` Quellen, `16` Grafiken und Sprach-/Linter-Vorgaben verifiziert; `W-09` gelöst; `A-P8-08` eindeutig nummeriert | Nach Antworten zu `F-26..F-28` sofort `P10` (V6) oder Bau freigeben |
| 5 *(vorgezogen, `E-035`)* | **P10 Plan** | **Geliefert 2026-11-28, wartet auf P0-Abnahme** | `research/10-plan.md`, `research/10-backlog.yaml` | 46 Arbeitspakete (`WP-001`–`WP-046`) + 6 Inhaber-Schritte (`T-01`–`T-06`), Meilensteine `M0`–`M5`; `E-033`–`E-035` eingetragen; Workers-Free-Plan-Limits live geprüft (20 000 Dateien, 25 MiB je Datei); `F-29`–`F-31` entschieden (`E-036`–`E-038`), Prüf-Markierung `E-039` als `WP-046` | P0-Abnahme, dann Bau ab `M0` (`T-01`, `WP-001`, `WP-002`) |
| 5b *(neu nach `E-032`)* | **MVP-Bau (`SeTi100/antischwurb`)** | Wartet auf `F-28` / `P10` | Lauffähige MVP-Seite (inkl. Pipeline, Linter & `W-09`-Test) | Nach `E-032`: Seite muss laufen, **bevor** `P9` startet; `rules/05-kommunikation.yaml` ergänzen & `GCB 2025` nachführen | Direkt vor `P9` umsetzen |
| 6 *(nach Bau laut `E-032`)* | **P9 Red Team** | Wartet auf laufende MVP-Seite (`E-032`) | `research/09-pruefung.md` | Prüft `08-*` (inkl. `54` Sätze aus Kap. 8.3 & `5` Punkte in 8.4) direkt gegen die laufende Webseite (`02–08` + Live-Site) | Startet, sobald MVP-Seite läuft (`E-032`) |
| – | **P0 Abschluss** | Wartet | `research/00-zusammenfassung.md` | – | Abschlussprüfung nach `P9` / Korrekturen |

---

## 2. Detaillierte Prüfungsergebnisse Runde 3 (`P7` & `P6` 2. Lauf)

### P7 – Recht und Lizenzen (`07-recht.md`)
- **Abnahme-Prüfung (28.11.2026) – bestanden (0 inhaltliche Mängel):**
  - Alle **78/78** P3-Datensätze erfasst (`62× mirror_erlaubt: ja`, `16× fallback`), Cloudflare DPF bis `2027-09-15` & Customer DPA (`E-022`), `MIT` + `CC-BY-4.0` w/ NC-Ausnahme (`E-021`), `8× [FACHPERSON]`.

### P6 – Technik und UX (2. Lauf, `06-technik.md`)
- **Abnahme-Prüfung (28.11.2026) – bestanden mit kleinen Übergabeauflagen an `P10`/Bau (0 kritische Mängel):**
  - `Astro v7.4.13`, `Apache ECharts v6.1.0`, `S1–S5`, `3`-Klassen-Speichermodell (`56+5+1 / 16`), Python `3.12+` ohne MVP-Secrets (`E-018`), `hadcrut-5-2-0-0`-CI (`E-031`), Cloudflare Workers Static Assets (`wrangler.jsonc`, `E-016`/`E-022`), eigener Service Worker (`public/sw.js`), `[Text]{cite="..."}` (`W-07`), Text-Linter in `ci.yml` (`E-017`/`E-027`), 45-Tage-Heartbeat und SVG-/`<details>`-/Print-Fallback.

---

## 2b. Detaillierte Prüfungsergebnisse Runde 4 (`P8` Inhalts-Architektur)

### P8 – Synthese: Inhalts-Architektur (`08-architektur.md` & `08-seiten.yaml`)
- **Unabhängige P0-Abnahme-Prüfung (`28.11.2026`) – bestanden (0 kritische Mängel):**
  - **Vollständigkeit Seiten & Bereiche:** Alle **`10/10` MVP-Bereiche** (`globale-temperatur`, `waermeinseleffekt-messdaten`, `treibhausgase`, `eiszeiten-milankovic`, `isotopen-kohlenstoffbudget`, `sonnenaktivitaet`, `ozeanwaerme`, `meereis`, `ozonloch-erfolgsgeschichte`, `regional-dach-klima-gletscher`) plus `/methodik/` (`methoden-datenarten`, `301`-Redirect, `A-P8-02`), Startseite mit `klimageschichte-800k`, Quellenverzeichnis, Glossar (`30` Begriffe), `/bald/`, `/impressum/` (Platzhalter `Güterstrasse 10, 8952 Schlieren, Postfach 382`, `E-029`) und `/datenschutz/` (`E-016`, `E-022`) spezifiziert.
  - **Behauptungsseiten & Vorlage (`P2` & `P5`):** Alle **`19/19` MVP-Behauptungen** (`18` in den 10 Bereichen + `wettervorhersage-keine-woche` auf `/methodik/`) vollständig ausformuliert; **`11/11` Pflichtabschnitte** lückenlos vorhanden; `sonne-ist-schuld` korrekt mit `HOCH` geführt; `DachSwitcher` (`E-009`, inkl. `<details>`-No-JS-Fallback) und Pflichtlink `/behauptungen/nur-zwei-prozent/#laenderperspektive` (`A-P8-01`) ausgearbeitet.
  - **Belegsyntax & Quellensystem (`W-07`, `P3`, `P7`):** **`148/148` `cite`-Links** in den `19` Behauptungen zeigen auf gültige `quelle_id#zitat_id`-Einträge (`0` defekte Links, `0` Alt-Syntax `{.source-ref}`). Insgesamt **`60` Quellenseiten** (`41` P3-Datensätze mit **`0` P7-`mirror_erlaubt`-Abweichungen** + `19` Literatur-/Berichtsquellen mit `quellentyp` / `datenart: null`, `A-P8-03`).
  - **Grafiken & Lizenzen (`P3`, `P4`, `P6`, `P7`):** Alle **`16` Grafikspezifikationen** verwenden ausschließlich gültige, vollständige P3-IDs (`0` ungültige IDs, `bfe-ogd35` nicht als Kurz-ID in Grafiken), setzen `klimageschichte-800k` gemäß `E-023`/`E-024`/`E-031` um (`hadcrut-5-2-0-0` 95-%-CI, eigene Antarktis-Achse mit 2×-Hinweis, kompaktes Holozän-Band) und halten `0` NC-Serien in MVP-Grafiken ein (`A-P8-06`; `glamos-massbalance` über `F-26` geklärt).
  - **Sprache & Linter (`E-025`–`E-027`):** Eigenständige Prüfung über `08-seiten.yaml` bestätigt **`0` Treffer** für `ß`, `„`/`“`, Gender-Sonderzeichen (`:innen`, `*innen`, `_innen`, `/innen`, Binnen-I), Anrede (`Sie`/`du`), Sperrwörter (`hart_gesperrt`), `H1 > 12 Wörter` oder Fragezeichen im `H1`.
  - **Übergabe-Hinweise für `P10` / Bau & `P9`:**
    1. **`54` Sätze mit Zahlen ohne eigenes `cite` (Kap. 8.3):** Gezielt für **`P9` (Red Team)** aufgelistet, um sie an den Originalquellen zu verifizieren oder mit Zitatstellen zu versehen.
    2. **`GCB 2024` -> `GCB 2025`:** Textzahlen aus GCB 2024 (`friedlingstein-2025-gcb2024`) nach dem manuellen November-Import von `gcb-2025-*` (`E-019`) nachführen.
    3. **Repo-Linter-Sync (`A-P8-07`):** `rules/05-kommunikation.yaml` im Repo `SeTi100/antischwurb` beim Bau um `gender_sonderzeichen_muster` und `anrede_verboten` aus `research/05-kommunikation.yaml` ergänzen.
    4. **Doppelnummer in `08-architektur.md` Kap. 9 bereinigt:** Die zweite `A-P8-04` („Dritte belegte Nachfrage“) wird in `00-entscheidungen.md` eindeutig als `A-P8-08` geführt.

---

## 3. Widerspruchs-Register

| ID | Beteiligte | Beschreibung des Widerspruchs | Aktueller Status |
| :--- | :--- | :--- | :--- |
| **W-01** bis **W-06** | `P1`–`P3`, `P7` | MVP-Zuschnitt, Lücken, Mapping, `chemtrails`, `data/raw/`-Redistribution (`62× ja`, `16× fallback`), `vertrauen` | **Alle gelöst & abgenommen (`E-006..E-015`, `P2b`, `P7`)** |
| **W-07** | `P5` vs. `P6` | Unterschiedliche Inline-Quellensyntax (`{.source-ref}` vs. `{cite="id#zitat"}`) | **Gelöst (`P6` & `P8`: `148/148` im Format `[Text]{cite="quelle_id#zitat_id"}`)** |
| **W-08** | `P5` intern | `Skeptiker:innen` in `05-kommunikation.*` vs. `F-15` (ohne Sonderzeichen) | **Gelöst (`E-027` & `P8`: `05-kommunikation.md` bereinigt; Muster in `05-kommunikation.yaml`; `rules/` im Repo nachziehen)** |
| **W-09** | `P3` vs. `P4` | 800k-CO₂-Überlappung `1958–1978` (NOAA-Studie `17975` Composite inkl. Law Dome laden) | **Gelöst in `P8` (`A-P8-04`: `antarctica2015co2composite-noaa.txt` + Build-Test `<= 2 ppm`, Fallback separate Law-Dome-Datei; im Bau verifizieren)** |
| **W-10** | `P3` vs. `P6` | 4 offene P3-Archive (`39,1 MB`–`12,46 GB`) vs. GitHub-100-MB-Limit & ~14-GB-Runner-Disk | **Gelöst (`E-020`, `E-031` & `P6` 2. Lauf: `hadcrut-5-2-0-0` CI im MVP bestätigt)** |
| **W-11** | `E-016` vs. `P6` / `P7` | Wechsel auf Cloudflare Workers Static Assets (`antischwurb.seti100m.workers.dev`) & bestehende `ci.yml` | **Gelöst (`E-016`, `E-017`, `E-022`, `P6` & `P8`)** |

---

## 4. Aktuelle Dateien & nächster Ablauf

### Abgenommene Wissensbasis im Repository (`research/`)
- `research/00-entscheidungen.md` (`E-001`–`E-032` + `A-P8-01`–`08`), `research/00-offene-fragen.md`, `research/00-status.md`
- `research/01-themen.md`, `research/01-themen.yaml` *(53 Bereiche)*
- `research/02-behauptungen.md`, `research/02-behauptungen.yaml` *(46 Behauptungen)*
- `research/03-datenquellen.md`, `research/03-datenquellen.yaml` *(78 Datensätze)*
- `research/04-proxys.md`, `research/04-proxys.yaml` *(12 Einträge + `S1–S5`)*
- `research/05-kommunikation.md`, `research/05-kommunikation.yaml` *(12 Schreibregeln + Linter-YAML)*
- `research/06-technik.md` *(2. Lauf, verbindliche Architektur-Fassung inkl. YAML)*
- `research/07-recht.md` *(78/78 Lizenzentscheidungen + Hosting/DSG/URG)*
- `research/08-architektur.md`, `research/08-seiten.yaml` *(10 MVP-Bereiche, 19 Behauptungsseiten, 16 Grafiken, 60 Quellen)*

### Nächster Schritt (aufgrund `E-032`: MVP-Seite läuft vor `P9`)
1. **Jetzt:** Projektinhaber beantwortet **`F-28` (`HOCH`)** sowie **`F-26` & `F-27` (`MITTEL`)** in `research/00-offene-fragen.md`.
2. **Danach sofort:** Je nach `F-28` Erstellung von `antischwurb-research-prompts_V6.md` mit Freigabe für **`P10` (vorgezogener Umsetzungsplan vor Bau/`P9`)** oder direkter Übergang zum MVP-Bau im Repo `SeTi100/antischwurb` (und erst **danach** `P9` auf Basis der laufenden Seite).

---

## 5. Abweichungen der Inhalte von `08-seiten.yaml` (A-P10-05)

`08-seiten.yaml` bleibt Planungsstand. Korrekturen stehen nur in `src/content/`. Ein neuer Lauf von `tools/import_p8.py` würde sie überschreiben.

| Paket | Datei(en) in `src/content/` | Abweichung | Grund |
| :--- | :--- | :--- | :--- |
| WP-048 | 40 `quellen/*.yaml` | 133 Ersatz-Umlaute und «Gauß» in Schweizer Schreibweise | E-025, I-04 |
| WP-047 | `grafiken/{dach-temperatur, schweizer-gletscher, wetter-vs-klima, emissionen-laender-perspektiven, stadt-land-hochgebirge-ch, datenarten-vergleich}.yaml` | `seiten` = Seiten, die die Grafik tatsächlich zeigen. Gestrichen: `klima-es-wird-kaelter-wetter`, `klima-waermeinseleffekt`, `methoden-datenarten` und die zwei Bereiche, deren Seite die Grafik nur über Behauptungen oder einen Link erreicht. Ergänzt: `wettervorhersage-keine-woche` | I-01, E-009 |
| WP-047 | `behauptungen/co2-nur-004-prozent.md`, `quellen/ipcc-ar6-wg1.yaml` | Satz «Diese Spannweite steht auf der Seite zu Rückkopplungen» durch Beleg `ipcc-ar6-wg1#klimasensitivitaet` ersetzt (SPM A.4.4), Quelle in `quellen_rohdaten` | I-02 |
| WP-047 | `behauptungen/co2-mensch-anteil-winzig.md` | Satz «Die Seite zu Vulkanen folgt in Phase 2» gestrichen (Seite erst mit E2-10) | I-03 |
| WP-047 | 41 `quellen/*.yaml` | `unabhaengigkeit_hinweis` und `rohdaten_basis` in Einfache Sprache, höchstens 3 Sätze | I-04 |
| WP-047 | `grafiken/dach-temperatur.yaml` | Textbausteine des DachSwitchers als `dach_varianten.<LAND>.text` übernommen | V-05 |
