# 13 – Prüfung des Ausführungsplans gegen Architektur und Recherche (Stand 29.11.2026)

**Auftrag (Tim, 29.11.2026):** Vor dem Weiterbau prüfen, ob der Ausführungsplan ([10-plan.md](10-plan.md), [10-backlog.yaml](10-backlog.yaml), [12-launch-plan.md](12-launch-plan.md)) keine Seite vergisst, alle recherchierten Inhalte nutzt und alles korrekt verlinkt. Dazu eine Bestandsaufnahme, was von der Architektur ([08-architektur.md](08-architektur.md), [08-seiten.yaml](08-seiten.yaml)) im Repo schon steht.

**Geprüft gegen:** [00-entscheidungen.md](00-entscheidungen.md) (E-001–E-041), [01-themen.yaml](01-themen.yaml), [02-behauptungen.yaml](02-behauptungen.yaml), [03-datenquellen.yaml](03-datenquellen.yaml), [04-proxys.md](04-proxys.md), [05-kommunikation.yaml](05-kommunikation.yaml), [06-technik.md](06-technik.md), [07-recht.md](07-recht.md), [11-ux-review.md](11-ux-review.md) und den Code auf `main` (Stand `44dc06f`, nach PR #25).

**Status:** Am `2026-11-29` vollständig freigegeben (`E-042`) und in [10-backlog.yaml](10-backlog.yaml) eingetragen. «WP-040a» heisst dort `WP-040` (Glossar, `/bald/`), «WP-040b» heisst `WP-051` (Methodik).

**Methode:** Alle Zählungen stammen aus einem maschinellen Abgleich der YAML-Dateien und des Repos (Skript in Anhang A, jederzeit wiederholbar). Wo ein Befund auf Lesen beruht, steht die Fundstelle dabei.

---

## 0. Kurzfassung

**Was gut ist:** Der Plan ist im Kern vollständig. Jeder der 13 Seitentypen aus [08-seiten.yaml](08-seiten.yaml) (`url_struktur`) hat ein Arbeitspaket. Alle 19 Behauptungsseiten, 16 Grafiken, 60 Quellenseiten, 30 Glossarbegriffe, `/methodik/`, `/bald/`, `/impressum/` und `/datenschutz/` sind verteilt. Alle **148 Belege** in den Behauptungen und die 5 Belege auf Startseite und im DachSwitcher lösen auf eine bestehende Zitatstelle auf (0 Fehler). Jede der 60 Quellen wird von mindestens einer Seite oder Grafik gebraucht. Die Inhalte liegen bereits vollständig importiert im Repo (`src/content/`), M0, die UX-Pakete A–F und die Launch-Pakete L-01–L-06 sind gemergt.

**Was fehlt oder nicht passt (wichtigste Punkte):**

1. **Verlinkung vor dem Vollausbau ungeregelt.** Ab M2 sind nur 3 von 19 Behauptungen live. Startseite, Bereichsseiten, Quellenseiten (Rücklinks) und Filter würden auf 16 noch nicht freigeschaltete Seiten zeigen. Für die Navigation gibt es diese Regel schon (`src/lib/navigation.ts`), für Inhaltslinks nicht. → neues Paket **WP-049**.
2. **IDs ≠ Slugs.** Bei 9 von 19 Behauptungen unterscheidet sich die ID vom öffentlichen Pfad (z. B. `klima-gab-es-schon-immer` → `/behauptungen/klimawandel-gab-es-schon-immer/`). Startseite und Bereiche verweisen über IDs. Es fehlen ein zentraler ID→Pfad-Auflöser und 301-Weiterleitungen. → **WP-049**.
3. **Vier Grafik-Zuordnungen widersprechen sich** (`grafiken[].seiten` vs. `behauptungen[].grafik_ids`), darunter `dach-temperatur` auf `es-wird-kaelter`, was E-009 widerspricht. → **WP-047**.
4. **Zwei Sätze versprechen Seiten, die es nicht gibt:** «Diese Spannweite steht auf der Seite zu Rückkopplungen» (`co2-nur-004-prozent`, eine der drei ersten Seiten) und «Die Seite zu Vulkanen folgt in Phase 2». → **WP-047**.
5. **Texte ausserhalb der Behauptungen werden nicht geprüft.** Der Linter liest nur `.md`-Dateien. In 32 von 60 Quellen stehen öffentliche Texte mit Ersatz-Umlauten («Unabhaengige», «Ueberlappung») und ein «ß» («Gauß»). → **WP-048** + **WP-047**.
6. **FreshnessBadge kennt keinen Zustand «noch nicht abgerufen».** Bis alle Fetcher laufen (M4), hätten rund 30 Quellen keinen Status; die Vorgabe «unbekannt = Fehler» zeigt dann fälschlich «Abruf fehlgeschlagen». → Ergänzung **WP-020**.
7. **Ohne Paket:** Sitemap/`robots.txt`/Meta-Beschreibungen/Vorschaubild (für das Bekanntmachen nach E-038), Grafik-Aktionen «Link kopieren / PNG speichern» (UX E5, Code liegt schon bereit), Namensnennung der Datenquelle unter jeder Grafik (CC BY), Weg «Fehler melden». → **WP-050**, Ergänzungen **WP-015**, **WP-040**.
8. **Recherche teilweise ungenutzt:** 5 geprüfte P3-Datensätze zu MVP-Bereichen tauchen in P8 ohne Begründung nicht auf (u. a. `noaa-uscrn-monthly`, `noaa-gml-ghg-global`). 4 der 15 häufigsten Behauptungen haben kein Phase-2-Paket. → Fragen **F-37**, **F-38**.

**Neue Pakete:** WP-047 (Inhalts-Korrekturen), WP-048 (Linter für alle öffentlichen Texte), WP-049 (Live-Verlinkung, ID→Pfad, Weiterleitungen, interner Linkcheck), WP-050 (Auffindbarkeit). Dazu 12 Ergänzungen an bestehenden Paketen (Kap. 7.2) und zwei Betriebsregeln (B-08, B-09).

**Reihenfolge:** WP-047–049 vor WP-018/WP-021 (sie ändern Inhalte und Regeln, die alle Seiten erben). `T-03` (GCB) und `WP-042`/`T-04` (Lizenzmails) sofort, weil sie von aussen abhängen. Glossar, `/bald/`, Impressum und Datenschutz früher ziehen, weil sie keine Daten brauchen (Kap. 8).

---

## 1. Was der Plan richtig abdeckt

| Prüfpunkt | Soll (08) | Im Plan | Im Repo | Beleg |
| :--- | :--- | :--- | :--- | :--- |
| Seitentypen | 13 (`url_struktur`) | 13 | 1 von 13 (`404`) + Platzhalter-Startseite | Kap. 2 |
| Behauptungsseiten | 19 | WP-021 (3) + WP-036 (5) + WP-037 (5) + WP-038 (6) | 19 Inhaltsdateien, 0 Seiten | `src/content/behauptungen/` |
| Bereichsseiten | 10 + `/methodik/` | WP-021 (2), WP-039 (8), WP-040 | 10 Inhaltsdateien | `src/content/bereiche/` |
| Grafiken | 16 | WP-016, 017, 031–035 | 16 Definitionen, 0 gerendert | `src/content/grafiken/` |
| Quellenseiten | 60 | WP-020 | 60 Inhaltsdateien | `src/content/quellen/` |
| Glossar | 30 | WP-040 | 30 Einträge | `src/content/glossar.yaml` |
| Belege in Behauptungen | 148 | WP-007, WP-043 | 148, alle auflösbar | `src/pages/inhalte.json.ts` |
| Belege ausserhalb | 5 (Startseite 2, DachSwitcher 3) | nicht gezählt | Startseite importiert, DachSwitcher nicht | Kap. 3, V-05 |
| Datensätze in Grafiken | 40 | WP-012, 014, 024–030 | 0 Fetcher | `pipeline/` |
| Redirect `/themen/methoden-datenarten/` | 301 → `/methodik/` (A-P8-02) | WP-004 | vorhanden | `public/_redirects` |
| Pflichtlink `#laenderperspektive` (A-P8-01) | 1 | WP-033, WP-037 | – | – |
| DachSwitcher nur auf 3 Seiten (E-009) | 1 Bereich + 2 Behauptungen | WP-035 | `land.ts`, `SegmentSchalter.astro` | – |
| Übergabepunkte P6/P8 → P10 | 6 + 6 | `abdeckung.pflichtpunkte_uebergabe` | – | [10-backlog.yaml](10-backlog.yaml) |

Die Abschnittsreihenfolge der Behauptungsseite (11 Abschnitte, «Was daran stimmt» vor «Wo der Fehlschluss liegt») ist in WP-018 als DOM-Test festgehalten und entspricht der Projektregel und [05-kommunikation.md](05-kommunikation.md) Kap. 3.

---

## 2. Seiten und Komponenten: Abdeckung und Bestand

### 2.1 Seiten

| Pfad (08) | Datei (08) | Paket | Im Repo | Bemerkung |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | WP-021 | Platzhalter | Blöcke «Häufige Behauptungen» (6) und «Themen» (10) zeigen bei M2 auf nicht freigeschaltete Seiten (V-01) |
| `/themen/` | `themen/index.astro` | WP-039 | fehlt | Kachel «Anzahl Behauptungen»: nicht festgelegt, ob nur primär oder mit «Auch relevant» (V-08) |
| `/themen/<bereich>/` (10) | `themen/[bereich].astro` | WP-021 (2), WP-039 | fehlt | «Quellenliste» je Bereich ist in 08 nicht definiert (V-09) |
| `/behauptungen/` | `behauptungen/index.astro` | WP-039 | fehlt | Filter-Chips: `wettervorhersage-keine-woche` gehört zu keinem der 10 Bereiche (V-08) |
| `/behauptungen/<slug>/` (19) | `behauptungen/[slug].astro` | WP-018, 021, 036–038 | fehlt | Breadcrumb für die Methodik-Begleitbehauptung fehlt (V-07) |
| `/methodik/` | `methodik.astro` | WP-040 | fehlt | Grafik-Zuordnung widersprüchlich (I-01), NC-Liste ohne Linkziel (V-06) |
| `/quellen/` | `quellen/index.astro` | WP-020 | fehlt | – |
| `/quellen/<id>/` (60) | `quellen/[id].astro` | WP-020 | fehlt | Status «noch nicht abgerufen» fehlt (F-02); Rücklink-Zahl falsch angegeben (V-04) |
| `/glossar/` | `glossar.astro` | WP-040 | fehlt | Anker je Begriff nicht vorgegeben (V-10) |
| `/bald/` | `bald.astro` | WP-040 | fehlt | Anker je Thema fehlen für Verweise aus «Auch relevant» (V-03) |
| `/impressum/` | `impressum.astro` | WP-041, T-05 | fehlt | – |
| `/datenschutz/` | `datenschutz.astro` | WP-041 | fehlt | Text nennt einen Hell-/Dunkel-Schalter, den es nicht gibt (R-01) |
| `/404` | `404.astro` | WP-003 | **vorhanden** | – |
| `/sitemap.xml`, `/robots.txt` | – | **kein Paket** | fehlt | A-P10-07 setzt eine Sitemap voraus (C-01) |
| `/manifest.webmanifest`, `/sw.js`, Icons | `public/` | WP-022 | fehlt | – |

### 2.2 Komponenten

| Komponente (08 / 06) | Paket | Im Repo | Stand |
| :--- | :--- | :--- | :--- |
| `BaseLayout` mit Prop `zitate` | WP-003, UX C | `src/layouts/BaseLayout.astro` | **fertig**; muss auf Startseite und DACH-Seiten auch gesetzt werden (Belege ausserhalb der Behauptungen) |
| Kopf, Haupt- und Fussnavigation | WP-039, UX B | `src/components/Seitenrahmen.astro`, `src/lib/navigation.ts` | **fertig** (zeigt nur gebaute Seiten) |
| Breadcrumb | WP-018 | – | fehlt |
| MythBox, «Was daran stimmt», Bänder | WP-018, UX F4/F5 | CSS `.behauptung-kasten`, `.was-stimmt`, `.band` | Stil fertig, Komponente fehlt |
| FallacyLabel, SourceList | WP-018 | – | fehlt |
| CitationLink / Quellen-Vorschau | WP-019, UX C | `src/plugins/remark-citations.ts`, `ZitatVorschau.astro`, `src/scripts/zitat-vorschau*.ts` | **fertig** (Verhalten); Einbindung offen |
| ChartIsland, `paleo-axis.ts`, DatenartBadge | WP-015 | `src/lib/grafik-bewegung.ts`, `SegmentSchalter.astro` | Bewegung und Preset-Schalter fertig, Grafik fehlt |
| FreshnessBadge | WP-020, UX E7 | `StatusBadge.astro`, `src/lib/aktualitaet.ts` | Basis fertig, 6. Zustand fehlt (F-02) |
| DachSwitcher | WP-035, UX E1/E2 | `src/lib/land.ts`, `SegmentSchalter.astro` | Basis fertig |
| Karten, Filter | WP-039, UX F1–F3 | `.karte`, `src/scripts/filter.ts`, `src/lib/suche.ts` | **fertig** (Logik) |
| Rückmeldung «Kopiert ✓» | UX E5 | `src/scripts/rueckmeldung.ts` | fertig, **von keinem Paket genutzt** (C-02) |
| Update-Banner | WP-022, UX E6 | `.hinweis-banner` | Stil fertig |
| Service Worker, Manifest | WP-022 | – | fehlt |
| Pagefind-Suche | WP-045 (optional) | – | fehlt |

### 2.3 Prüf- und Betriebswerkzeuge (bereits vorhanden)

`tools/textlint.py` (Linter, aber nur `.md`), `tools/check_licenses.py`, `tools/import_p8.py`, `tools/build-report.mjs` (Grössen- und Regelgrenzen), `tools/live_check.py` (L-04), `tests/e2e/barrierefreiheit.spec.ts` (L-02, prüft automatisch jede gebaute Seite), `lighthouserc.json` (L-03), `.github/dependabot.yml` (L-05), `setup/rollback.md` (L-06). `pipeline/*.py` sind Platzhalter, `data/processed/` ist leer, `data/status.json` liegt noch nicht auf `main`.

---

## 3. Verlinkung

| ID | Befund | Gewicht | Beleg | Vorschlag |
| :--- | :--- | :--- | :--- | :--- |
| **V-01** | Ab M2 sind 3 Behauptungen live, 16 nicht (A-P10-07). Startseite (6 Karten, davon 4 nicht live), `/themen/treibhausgase/` («Auch relevant»: `co2-mensch-anteil-winzig`), Quellenseiten-Rücklinks und später `/behauptungen/` würden auf Entwürfe zeigen. WP-021 sagt nur «übrige 16 Seiten noch nicht verlinkt (draft)». Im Repo steht `entwurf: false` bei allen 19. | hoch | [10-backlog.yaml](10-backlog.yaml) WP-021; `src/content/behauptungen/*.md` | Eine Funktion `istLive()` / `pfadZu()` in `src/lib/`, analog `navigation.ts`; jeder Inhaltslink läuft darüber; Entwürfe erscheinen nirgends als Link, nicht in Sitemap und nicht im Filter (**WP-049**) |
| **V-02** | 9 Behauptungs-IDs ≠ Slug: `klima-es-wird-kaelter-wetter`, `klima-erwaermungspause`, `klima-waermeinseleffekt`, `klima-daten-manipuliert`, `klima-gab-es-schon-immer`, `deutschland-nur-zwei-prozent`, `klima-antarktis-eis-waechst`, `ozonloch-schrumpft-nicht-verbot-nutzlos`, `alpengletscher-waren-frueher-schon-klein`. Startseite (`auswahl`) und Bereiche (`behauptungen`, `sekundaer`) verweisen über die ID. | hoch | [08-seiten.yaml](08-seiten.yaml) `startseite.bloecke`, `bereiche` | Auflösung ID → `/behauptungen/<slug>/` nur zentral; zusätzlich 9 Einträge `/behauptungen/<id>/ → /behauptungen/<slug>/ 301` in `public/_redirects` (Platz: 2 000 statische Regeln, [Cloudflare Redirects](https://developers.cloudflare.com/workers/static-assets/redirects/)) (**WP-049**) |
| **V-03** | 11 `sekundaer_bereiche`-Einträge zeigen auf Bereiche ausserhalb des MVP (`strahlungsantrieb`, `kosten-klimaschutz`, `erneuerbare-energien`, `atmosphaerische-fingerabdruecke`, `eisschilde`, `biodiversitaetsverlust`, `saurer-regen-erfolgsgeschichte`, `gebirgsgletscher`, `holozaen-2000-jahre`, `modell-trefferquote`). Nur 3 davon stehen auf `/bald/`. | mittel | [08-seiten.yaml](08-seiten.yaml) `behauptungen[].sekundaer_bereiche` | Regel: Nicht-MVP-Bereiche nie als Link; steht der Bereich auf `/bald/`, Link auf `/bald/#<id>` (Anker in WP-040) (**WP-049**) |
| **V-04** | WP-020 verlangt «Rücklinks zählen insgesamt 148». 148 ist die Zahl der Belege. Verschiedene Paare Seite × Zitatstelle gibt es in den Behauptungen **109**, dazu 2 auf der Startseite und je 3 auf jeder Seite mit DachSwitcher. | mittel | Anhang A | Abnahme: Rücklink-Zahl wird im Build aus den Belegen berechnet und gegen die Zählung im Test geprüft, nicht als feste Zahl (**WP-020**, **WP-043**) |
| **V-05** | Die 3 Textbausteine des DachSwitchers (`meteoschweiz-ch2025#ueber-2-grad`, `uba-lufttemperatur-2026#10-waermste-jahre`, `geosphere-klimabilanz-2026#messreihe-1767`) stehen nur in `08-seiten.yaml` `dach_switcher`, nicht in `src/content/`. WP-035 nennt diese Quelle nicht als Eingabe. | mittel | [08-seiten.yaml](08-seiten.yaml) Z. 5397 ff.; `grep` in `src/content/grafiken/` ohne Treffer | Textbausteine in `src/content/grafiken/dach-temperatur.yaml` (`dach_varianten.<LAND>.text`) übernehmen; Belegprüfung von `inhalte.json.ts` auf Grafik- und Seiten-Dateien ausweiten (**WP-047**, **WP-049**) |
| **V-06** | Methodik `#lizenzen` nennt 5 NC-Datensätze als IDs (`berkeley-earth-hr`, `silso-sunspot-v2`, `glamos-massbalance`, `faostat-crops-livestock`, `bafu-empa-kunststoffe-ch`). Nur `glamos-massbalance` hat eine Quellenseite. A-P8-06 sagt «nur als Quellenlink», ein Ziel ist nicht festgelegt. | mittel | `src/content/seiten/methodik.yaml` Z. 54 | Namen ausschreiben, extern auf `landing_url` aus [03-datenquellen.yaml](03-datenquellen.yaml) verlinken, keine neue Quellenseite (**WP-040**) |
| **V-07** | Breadcrumb «Start › Themen › Bereich › Behauptung» passt nicht für `wettervorhersage-keine-woche` (Bereich `methoden-datenarten` = `/methodik/`). | niedrig | [08-architektur.md](08-architektur.md) Kap. 1.2 | Für diese Seite «Start › So arbeiten wir › Behauptung» (**WP-018**) |
| **V-08** | `/behauptungen/`-Filter: Chips nur für die 10 Bereiche würden `wettervorhersage-keine-woche` nie treffen; `/themen/`-Kachelzahl ist unbestimmt. | niedrig | [11-ux-review.md](11-ux-review.md) F2 | 11. Chip «So arbeiten wir»; Kachel zählt nur primäre Behauptungen (**WP-039**) |
| **V-09** | Bereichsseite verlangt eine «Quellenliste», 08 legt keine Quelle dafür fest. | niedrig | [08-architektur.md](08-architektur.md) Kap. 1.4 | Vereinigung aus `p3_ids` der Hauptgrafik(en) und `quellen_rohdaten` der primären Behauptungen, sortiert nach `rang` (**WP-039**) |
| **V-10** | Glossar ohne Anker; spätere Verweise aus Texten (R-06) hätten kein Ziel. | niedrig | [05-kommunikation.md](05-kommunikation.md) R-06 | Anker `#<begriff-slug>` je Eintrag (**WP-040**) |
| **V-11** | Interner Linkcheck erst in WP-039 (M4). Ab M2 ist die Seite schon öffentlich. | mittel | [10-backlog.yaml](10-backlog.yaml) WP-039 | Linkcheck über `dist/` (alle `href`, alle Anker `#zitat_id`) ab WP-021 in CI (**WP-049**) |

**Zitatstellen ohne Rücklink aus einem Text (9):** `dwd-regional-averages-de#jahresmittel-de`, `epica-bereiter-800kyr-co2#vorindustriell-280`, `geosphere-histalp-at#wien-ab-1775`, `geosphere-spartacus-v3#raster-1961-2025`, `glamos-massbalance#massenbilanz-reihe`, `ipcc-ar6-wg1#aerosole-1950-1970`, `nasa-gistemp-v4#trend-ab-1880`, `noaa-globaltemp-v6#trend-ab-1850`, `noaa-gml-co2-mlo#jahresgang`. Das ist zulässig (die Quellen speisen Grafiken), aber die Quellenseite zeigt dann eine Stelle ohne Bezug. Vorschlag: Quellenseite listet zusätzlich «Verwendet in Grafik …» aus `grafiken[].p3_ids` (**WP-020**).

---

## 4. Inhalte und Nutzung der Recherche

### 4.1 Widersprüche und Textfehler in den Inhalten

| ID | Befund | Gewicht | Beleg | Vorschlag |
| :--- | :--- | :--- | :--- | :--- |
| **I-01** | Grafik-Zuordnungen widersprechen sich: `dach-temperatur.seiten` enthält `klima-es-wird-kaelter-wetter` (Seite nutzt `wetter-vs-klima`, `globale-temperatur-ab-1850`; DachSwitcher dort verstiesse gegen E-009). `schweizer-gletscher.seiten` enthält `klima-waermeinseleffekt` (Seite nutzt nur `stadt-land-hochgebirge-ch`). `wetter-vs-klima.seiten` enthält `methoden-datenarten`, die Methodik zeigt aber nur `datenarten-vergleich`. `datenarten-vergleich.seiten` fehlt `wettervorhersage-keine-woche`, obwohl die Seite die Grafik nutzt. | hoch | [08-seiten.yaml](08-seiten.yaml) Z. 2778, 2911, 2997, 3077 | `seiten` an `grafik_ids` angleichen (die drei überzähligen streichen, eine ergänzen); Schema-Test: `grafik.seiten` = Menge der Seiten mit `grafik_ids`/`hauptgrafik` (**WP-047**) |
| **I-02** | «Diese Spannweite steht auf der Seite zu Rückkopplungen.» – eine solche Seite gibt es weder im MVP noch auf `/bald/`. Betrifft eine der drei ersten Seiten (M2). | hoch | `src/content/behauptungen/co2-nur-004-prozent.md` Z. 54 | Satz streichen oder durch einen Beleg ersetzen (z. B. Zitatstelle in `ipcc-ar6-wg1`, neu anzulegen) (**WP-047**) |
| **I-03** | «Die Seite zu Vulkanen folgt in Phase 2.» – Vulkane (`vulkane-mehr-co2`) hat kein Phase-2-Paket. | mittel | `src/content/behauptungen/co2-mensch-anteil-winzig.md` Z. 72 | Satz streichen oder Epic ergänzen (F-38) (**WP-047**) |
| **I-04** | 32 von 60 Quellen enthalten in öffentlichen Feldern (`unabhaengigkeit_hinweis`, `rohdaten_basis`) Ersatz-Umlaute aus P3 («Unabhaengige», «Ueberlappung», «jaehrliche», «Oesterreich») und Fachjargon; `hadcrut-5-2-0-0` enthält «Gauß» (E-025: kein ß). Diese Felder erscheinen auf der Quellenseite im Abschnitt «Rohdaten und Unabhängigkeit». | hoch | z. B. `src/content/quellen/hadcrut-5-2-0-0.yaml` Z. 26; Liste in Anhang A | Texte in Einfache Sprache und Schweizer Rechtschreibung überarbeiten (2–3 Sätze, wie `einfache_erklaerung`) (**WP-047**); Linter erweitern (**WP-048**) |
| **I-05** | Linter-Wortzählung weicht von P8 ab: Repo-Linter meldet für alle 19 Seiten 344–399 Wörter (Ziel 400–650), P8 zählte 413–454. Grund: `tools/textlint.py` zählt nur den Markdown-Körper, nicht H1, Behauptung, Kurzantwort und Fazit aus dem Frontmatter. Dazu 2 echte Lesbarkeitswarnungen (Flesch-Amstad 51 bei `daten-manipuliert`, 58 bei `eisbaeren-nehmen-zu`, Ziel ≥ 60 nach [05-kommunikation.md](05-kommunikation.md) R-12). | mittel | Lauf `python -m tools.textlint` am 29.11.2026: 0 Fehler, 21 Warnungen | Zählung um die Frontmatter-Textfelder ergänzen, damit Warnungen wieder etwas bedeuten; die 2 Lesbarkeitswarnungen in WP-036/WP-038 abarbeiten (**WP-048**) |
| **I-06** | Datenschutz nennt «den Hell-/Dunkelmodus» im localStorage. Es gibt keinen Schalter; der Modus folgt der Systemeinstellung (`prefers-color-scheme` in `src/styles/tokens.css`). | mittel | `src/content/seiten/datenschutz.yaml` Z. 23 | Satz auf das Land im Umschalter beschränken (**WP-041**) oder Schalter bauen (nicht empfohlen, 06 Kap. 8 verlangt 0 KB JS auf Textseiten) |
| **I-07** | WP-040 schreibt «ohne JavaScript (ausser CitationLink-Inline-Script)». Die CSP erlaubt kein Inline-Script (`script-src 'self'`); die Vorschau läuft bereits als eigene Datei. | niedrig | `public/_headers`; [10-backlog.yaml](10-backlog.yaml) Z. 706 | Formulierung «ausser Quellen-Vorschau (eigene Datei)» (Backlog-Korrektur) |

### 4.2 Nutzung der Recherche-Dateien

| Datei | Genutzt | Nicht genutzt / offen | Bewertung |
| :--- | :--- | :--- | :--- |
| [01-themen.yaml](01-themen.yaml) | 10 MVP-Bereiche + Methodik (E-006, E-007), Bereichs-IDs (E-003) | 42 weitere Bereiche → Phase 2/3 | in Ordnung |
| [02-behauptungen.yaml](02-behauptungen.yaml) | 19 von 46 Behauptungen, Gegen-Gegenargumente als Nachfragen | 27 ohne Seite. Aus den **Top 15** fehlen Paket-Zuordnungen für Rang 6 `kein-wissenschaftlicher-konsens`, 12 `klimamodelle-liegen-immer-falsch`, 14 `co2-ist-pflanzennahrung`, 15 `extremwetter-nimmt-nicht-zu` (E2-01 deckt nur Rang 3, 4, 8, 9) | Lücke in Phase 2 → **F-38** |
| [03-datenquellen.yaml](03-datenquellen.yaml) | 60 von 78 Datensätzen als Quellenseite; 40 in Grafiken | **Ohne Begründung nicht übernommen**, obwohl sie MVP-Behauptungen belegen: `noaa-uscrn-monthly` (Public Domain, belegt `klima-waermeinseleffekt`), `noaa-gml-ghg-global` (CC0, CH₄/N₂O; Bereichsname nennt «CO2, CH4, N2O»), `lr04-benthic-stack` (Public Domain, Milanković über 5,3 Mio. Jahre), `uah-msu-v6-1-tlt` (Fallback; die Reihe, auf die sich Kritik oft stützt), `piomas-sea-ice-volume` (Fallback). Begründet weggelassen: `nasa-gistemp-v4-ensemble` (E-031), `nasa-ceres-ebaf-ed4-2`, `nasa-glossac-v2-24`, `carbon-majors-db` (E-018), `berkeley-earth-hr`, `silso-sunspot-v2` (A-P8-06) | Entscheidung nötig → **F-37** |
| [04-proxys.md](04-proxys.md) | Regeln 1–5 in Grafikspezifikation 08 Kap. 4.1; Holozän-Conundrum im Band (E-024) | Regeln 1–5 stehen nicht als Eingabe in WP-015/WP-016 | Eingabe ergänzen (Kap. 7.2) |
| [05-kommunikation.yaml](05-kommunikation.yaml) | Vorlage, Sprachregeln, Sperrwörter, Lesbarkeitsziele im Linter | Linter prüft nur Behauptungen (I-04, I-05); Vorlage Abschnitt 10 verlangt «Link zur Methodikseite», Abschnitt 11 «Kurzzitat, Datenart, Unabhängigkeits-Hinweis» – beides fehlt in WP-018; Textmuster Kap. 7.2 (Bausteine A–F) nicht als Eingabe für die Grafik-Pakete | Ergänzungen WP-018, WP-048 |
| [06-technik.md](06-technik.md) | Astro, ECharts, PWA, CitationLink, status.json, Pipeline, Budget, Hosting | Kap. 8.3 «0 KB JS auf Textseiten» nicht als Abnahme (nur «≤ 50 KB»); Kap. 9 Ordnerstruktur `data/raw/manifests/` vs. WP-010 | Ergänzung WP-043 |
| [07-recht.md](07-recht.md) | Impressum, Datenschutz, Lizenzen, Fallback, NC | Kap. 2: Namensnennung je Datensatz (`lizenz_pflichten`) unter jeder Grafik und in PNG-Exporten nicht als Abnahme ([CC BY 4.0, Abschnitt 3(a)](https://creativecommons.org/licenses/by/4.0/legalcode.de)); Kap. 4: «Behauptungen ohne Namen von Personen oder Organisationen» nicht geprüft; DPF-Ablauf `15.09.2027` ohne Erinnerung | Ergänzungen WP-015, WP-048, B-08 |
| [11-ux-review.md](11-ux-review.md) | Pakete A–F gemergt, Abnahmekriterien in WP-015 ff. | E5 (Kopieren, PNG-Export) ohne Paket; C3 (Touch-Ziel nur seitlich erweitern) nicht als Abnahme in WP-019 | Ergänzungen WP-015, WP-019 |

### 4.3 Entscheidungen E-001–E-041

Alle Entscheidungen mit Bau-Folgen sind im Plan aufgegriffen. Nicht referenziert sind nur E-003, E-004, E-008, E-011 und E-013; sie sind durch die Inhalte bereits erfüllt (IDs aus P1, `[UNGEPRÜFT]`-Regel, keine Chemtrails-Seite, Hosting durch E-016 ersetzt, P2b-Mapping im Import). Zwei Punkte brauchen eine schärfere Abnahme:

- **E-001 Nr. 3** (mindestens zwei unabhängige Quellen je Aussage): Linter prüft nur «Fehlschluss mit ≥ 2 Quellen». Die 54 Sätze ohne eigenen Beleg ([08-architektur.md](08-architektur.md) Kap. 8.3) gehen an P9 (WP-044). Die beiden Sätze aus I-02/I-03 stehen nicht in dieser Liste.
- **E-009** (Umschalter nur auf 3 Seiten): durch I-01 gefährdet; WP-035 prüft das bereits per Playwright, die Datenquelle muss aber zuerst stimmen.

---

## 5. Funktionen ohne Paket

| ID | Funktion | Grundlage | Vorschlag |
| :--- | :--- | :--- | :--- |
| **C-01** | `sitemap.xml` ohne Entwürfe, `robots.txt`, Meta-Beschreibung je Seite (heute überall derselbe Standardtext), Vorschaubild für geteilte Links, Favicon | A-P10-07 (Sitemap), E-038 (Seite bekannt machen), [Sitemaps-Protokoll](https://www.sitemaps.org/protocol.html) | **WP-050** |
| **C-02** | Grafik-Aktionen «Link kopieren» und «Grafik als PNG speichern» mit Rückmeldung | [11-ux-review.md](11-ux-review.md) E5; Code `src/scripts/rueckmeldung.ts` | Abnahme in **WP-015** |
| **C-03** | Namensnennung der Datenquellen und Lizenz unter jeder Grafik (und im PNG) | [07-recht.md](07-recht.md) Kap. 2 und 5; `lizenz_pflichten` je Quelle | Abnahme in **WP-015** |
| **C-04** | Weg «Fehler melden»: Methodik verweist auf Impressum oder Issue, es gibt aber keine Issue-Vorlage für Inhaltsfehler | `methodik.yaml` `#fehler-melden`; E-041 (Issues) | Issue-Vorlage `.github/ISSUE_TEMPLATE/inhalt.yml` (Seite, Satz, Beleg) in **WP-040** |
| **C-05** | Quellenseite «Verwendet in Grafik …» | V-04, 9 Zitatstellen ohne Text-Rücklink | Abnahme in **WP-020** |
| **C-06** | Status «noch nicht abgerufen» (siehe F-02) | Fetcher erst in M4 | Abnahme in **WP-020** |

---

## 6. Abhängigkeiten, Recht und Betrieb

| ID | Befund | Vorschlag |
| :--- | :--- | :--- |
| **F-01** | WP-040 hängt von WP-034 ab, verlinkt aber `wettervorhersage-keine-woche` (live erst mit WP-036). Glossar, `/bald/`, Impressum, Datenschutz brauchen keine Daten, stehen aber in M4. | WP-040 teilen: **WP-040a** Glossar + `/bald/` (jetzt, nach WP-049), **WP-040b** Methodik (nach WP-034); WP-041 direkt nach WP-018 |
| **F-02** | `src/lib/aktualitaet.ts` zeigt unbekannte Werte als Fehler (bewusst, UX E7). Vor dem ersten Abruf einer Quelle stünde dort «Abruf fehlgeschlagen». Betrifft ab M2 rund 30 Quellenseiten. | Sechster Zustand `ausstehend` («Noch kein automatischer Abruf») mit neutralem Symbol; `status.json` schreibt ihn für jede Quelle ohne Fetcher (**WP-020**, **WP-010**) |
| **F-03** | `T-03` (GCB bei ICOS) steht in M4, die neue Ausgabe erscheint jeweils im November. `T-04` (GLAMOS, BLV) hängt an WP-042, das keine Abhängigkeit hat; eine Antwort kann Wochen dauern. | Beides jetzt: `T-03` sofort, `WP-042` als nächstes kleines Paket, dann `T-04` |
| **R-01** | Datenschutz-Text (I-06). | WP-041 |
| **R-02** | DPF-Zertifizierung von Cloudflare gilt laut [07-recht.md](07-recht.md) Kap. 3 bis `15.09.2027`; 08 Kap. 6.4 verlangt die Aufnahme in die Launch-Checkliste. Im Plan steht das Datum nur im Ergebnistext von WP-041. | Betriebsregel **B-08**: im August 2027 und danach jährlich [DPF-Eintrag](https://www.dataprivacyframework.gov/participant/5666) prüfen und Datenschutz nachführen |
| **R-03** | Externe Links (`landing_url`, `download_url` der 60 Quellen) werden nur einmal im Abnahmelauf geprüft (WP-043). Anbieter ändern URLs (Risiko «hoch» in [10-plan.md](10-plan.md) Kap. 8). | Betriebsregel **B-09**: monatlicher Linkcheck im bestehenden Live-Check, tote Links als Issue `betrieb` |
| **R-04** | Kein Test, dass Behauptungstexte keine Personen, Parteien oder Firmen nennen ([07-recht.md](07-recht.md) Kap. 4). | Warnregel im Linter mit kurzer Namensliste und Hinweis auf Prüfung (**WP-048**) |

---

## 7. Konkrete Ergänzungen für den Backlog

### 7.1 Neue Arbeitspakete (Vorschlag, im Format von `10-backlog.yaml`)

```yaml
  - id: WP-047
    titel: Inhalts-Korrekturen vor dem Seitenbau
    meilenstein: M2
    typ: agent
    aufwand: M
    ziel: Alle Seiten erben widerspruchsfreie Inhalte; kein Satz verspricht eine Seite, die es nicht gibt.
    eingaben: [research/13-plan-pruefung.md Kap. 3–4, src/content/, research/08-seiten.yaml, research/03-datenquellen.yaml]
    ergebnis: "grafiken/*.yaml: seiten an grafik_ids angeglichen (I-01); Sätze I-02 und I-03 ersetzt oder belegt; unabhaengigkeit_hinweis und rohdaten_basis der 60 Quellen in Einfache Sprache und Schweizer Rechtschreibung (I-04); DachSwitcher-Textbausteine in dach-temperatur.yaml übernommen (V-05); 08-seiten.yaml bleibt Planungsstand (A-P10-05), Abweichungen in research/00-status.md."
    abnahme:
      - "Schema-Test: grafik.seiten == Menge der Seiten, die die Grafik als grafik_id/hauptgrafik/zusatzgrafik/grafik nutzen."
      - "grep: kein «Seite zu», «folgt in Phase» ohne Link auf eine gebaute Seite oder /bald/#id."
      - "Linter (WP-048) über src/content/quellen/: 0 Fehler."
      - "Belegprüfung findet die 3 DachSwitcher-Belege."
    abhaengig_von: [WP-048]
    entscheidungen: [E-009, E-025, A-P10-05]
    status: offen

  - id: WP-048
    titel: Linter für alle öffentlichen Texte
    meilenstein: M2
    typ: agent
    aufwand: S
    ziel: Sprachregeln gelten für jeden Text, der auf der Seite erscheint, nicht nur für Behauptungen.
    eingaben: [tools/textlint.py, rules/05-kommunikation.yaml, research/07-recht.md Kap. 4]
    ergebnis: "textlint prüft zusätzlich die Textfelder in src/content/{seiten,bereiche,grafiken,quellen}/*.yaml und glossar.yaml (Sprachregeln, Sperrwörter, ß, «…», Gender, Anrede, neu: Ersatz-Umlaute ae/oe/ue als Fehler mit Ausnahmeliste); Wortzählung der Behauptungen inklusive titel_h1, haeufige_behauptung, kurzantwort, fakten_fazit; Warnung bei Eigennamen von Personen/Parteien/Firmen in Behauptungstexten."
    abnahme:
      - "Testfall «Unabhaengige» in einer Quellen-YAML → Fehler; «Gauß» → Fehler."
      - "Wortzahlen der 19 Seiten liegen im Bereich der P8-Zählung (08 Kap. 8.2, ± 5 %)."
      - "CI ruft den erweiterten Linter auf; research/ bleibt ausgenommen (test_research)."
    abhaengig_von: []
    entscheidungen: [E-017, E-025, E-026, E-027]
    status: offen

  - id: WP-049
    titel: Live-Verlinkung, ID→Pfad, Weiterleitungen und interner Linkcheck
    meilenstein: M2
    typ: agent
    aufwand: M
    ziel: Kein Link führt auf eine nicht freigeschaltete oder nicht existierende Seite, ab der ersten öffentlichen Inhaltsseite.
    eingaben: [research/13-plan-pruefung.md Kap. 3, src/lib/navigation.ts, public/_redirects, research/08-seiten.yaml]
    ergebnis: "src/lib/verweise.ts: pfadZu(typ, id) für Behauptung (ID→Slug), Bereich (methoden-datenarten → /methodik/), Quelle, Grafik-Anker, Glossar; istLive() aus entwurf-Feld; Nicht-MVP-Bereiche → /bald/#id oder kein Link; 9 Weiterleitungen /behauptungen/<id>/ → /behauptungen/<slug>/ (301); tools/linkcheck.mjs prüft in dist/ jedes interne href und jeden Anker; CI-Schritt nach dem Build."
    abnahme:
      - "Unit-Tests: alle 19 IDs und 19 Slugs lösen auf denselben Pfad auf; Entwurf → kein Link."
      - "Linkcheck: 0 tote interne Links, 0 fehlende Anker, 0 Links auf Entwürfe."
      - "build-report: Weiterleitungen unter der Free-Plan-Grenze."
    abhaengig_von: []
    entscheidungen: [A-P8-01, A-P8-02, A-P10-07]
    status: offen

  - id: WP-050
    titel: Auffindbarkeit (Sitemap, robots, Beschreibungen, Vorschaubild)
    meilenstein: M4
    typ: agent
    aufwand: S
    ziel: Die Seite lässt sich finden und sauber teilen, bevor sie bekannt gemacht wird (E-038).
    eingaben: [research/10-plan.md A-P10-07, src/layouts/BaseLayout.astro, astro.config.mjs]
    ergebnis: "sitemap.xml aus allen live Seiten (ohne Entwürfe, ohne 404), robots.txt mit Sitemap-Verweis, Meta-Beschreibung je Seite (Behauptung: kurzantwort ohne Beleg-Markup; Bereich: kernfrage; Quelle: einfache_erklaerung), ein statisches Vorschaubild (eigene Datei, keine Fremd-Hosts), Favicon."
    abnahme:
      - "Sitemap enthält genau die Seiten, die istLive() liefert."
      - "Keine Seite mit dem Standardtext als Beschreibung."
      - "CSP unverändert; 0 Fremd-Hosts (build-report)."
    abhaengig_von: [WP-049]
    entscheidungen: [E-022, E-038, E-041]
    status: offen
```

### 7.2 Ergänzungen an bestehenden Paketen

| Paket | Ergänzung | Befund |
| :--- | :--- | :--- |
| WP-010 | `status.json` schreibt für jede der 60 Quellen einen Eintrag, ohne Fetcher den Zustand `ausstehend` | F-02 |
| WP-015 | Eingabe: [04-proxys.md](04-proxys.md) Regeln 1–5, [05-kommunikation.md](05-kommunikation.md) Kap. 7.2 (Bausteine A–F). Abnahme: unter jeder Grafik Zeile «Daten: <Institution>, <Lizenz>» aus `lizenz_pflichten`; Aktionen «Link kopieren» und «PNG speichern» mit `zeigeRueckmeldung()`, PNG enthält Titel, Datenquelle und Lizenz | C-02, C-03 |
| WP-016 | Eingabe: [04-proxys.md](04-proxys.md) Regeln 3–5 (Übergänge, Massstabswechsel) | 4.2 |
| WP-018 | Breadcrumb für Methodik-Begleitbehauptung; Abschnitt 10 mit Link auf `/methodik/`; SourceList mit Datenart und Unabhängigkeits-Hinweis je Eintrag; Varianten der Behauptung aufklappbar; alle Links über `pfadZu()`; Abhängigkeit WP-049 | V-07, 4.2 |
| WP-019 | Abnahme UX C3: Touch-Ziel seitlich erweitert, vertikal auf Zeilenhöhe begrenzt (kein Fehltreffer auf Nachbarzeilen) | 4.2 |
| WP-020 | Zustand `ausstehend`; Rücklinks berechnet statt «148»; Rücklinks nur auf live Seiten; Abschnitt «Verwendet in Grafik …»; Abhängigkeit WP-047 (Texte) | F-02, V-04, C-05 |
| WP-021 | Startseiten-Blöcke und Bereichsseiten zeigen nur live Behauptungen und gebaute Bereiche; `BaseLayout zitate` auf der Startseite; Abhängigkeit WP-047, WP-049; Satz I-02 vor Freischaltung korrigiert | V-01, I-02 |
| WP-035 | Eingabe: [08-seiten.yaml](08-seiten.yaml) `dach_switcher` (Textbausteine, Datenquellen je Land); Zusatzgrafik `schweizer-gletscher` auf der Bereichsseite | V-05 |
| WP-039 | Chip «So arbeiten wir»; Kachelzahl = primäre Behauptungen; Quellenliste nach V-09 | V-08, V-09 |
| WP-040 | Teilen in 040a (Glossar mit Ankern, `/bald/` mit Ankern) und 040b (Methodik, NC-Namen extern verlinkt, Issue-Vorlage «Fehler melden»); «Inline-Script» → «eigene Datei» | F-01, V-06, V-10, C-04, I-07 |
| WP-041 | Satz zum Hell-/Dunkelmodus streichen | I-06 |
| WP-043 | Zählungen: 148 Belege in Behauptungen + Belege auf Startseite und DachSwitcher; Rücklinks berechnet; Linkcheck aus WP-049; Textseiten ohne Grafik laden 0 KB JS ausser der Quellen-Vorschau (06 Kap. 8.3); Abhängigkeit WP-050 | V-04, 4.2 |
| `abdeckung` | Zeilen für `sitemap_robots: WP-050`, `verweise_live: WP-049`, `linter_yaml: WP-048`, `grafik_aktionen: WP-015` | – |

### 7.3 Betrieb

```yaml
  - id: B-08
    titel: Datenschutz-Grundlagen prüfen
    regel: Im August 2027 und danach jährlich DPF-Zertifizierung von Cloudflare (gültig bis 2027-09-15) und Customer DPA prüfen; Datenschutzseite nachführen.
  - id: B-09
    titel: Externe Quellenlinks prüfen
    regel: Monatlich landing_url und download_url aller Quellen prüfen (im Live-Check, L-04); tote Links als Issue mit Label betrieb.
```

---

## 8. Vorgeschlagene Reihenfolge

Grundsatz: Erst die Regeln und Inhalte festziehen, die jede Seite erbt, dann Daten und Grafiken, dann Seiten. Was von aussen abhängt, sofort anstossen.

| Schritt | Pakete | Warum jetzt |
| :--- | :--- | :--- |
| **1 sofort (Tim)** | `T-03` GCB-Dateien herunterladen | Neue Ausgabe erscheint im November; WP-030 wartet darauf |
| **2 sofort (klein)** | `WP-042` Mail-Entwürfe → `T-04` versenden | Antwort von GLAMOS/BLV kann Wochen dauern; Launch-Gate G5 |
| **3** | `WP-048` Linter → `WP-047` Inhalts-Korrekturen → `WP-049` Verweise | Billig, betrifft alle späteren Seiten; I-02 liegt auf einer M2-Seite |
| **4 (M1)** | `WP-010` → `WP-011` → `WP-012`, `WP-014` → `WP-013` (W-09); parallel `WP-015` → `WP-016`, `WP-017` | wie geplant; WP-010 mit Zustand `ausstehend` |
| **4 parallel** | `WP-024`–`WP-029` Fetcher | wie geplant, ab WP-011 |
| **5 (M2)** | `WP-018` → `WP-019` (Rest) → `WP-020` → `WP-021`; direkt danach `WP-041` und `WP-040a` | Erste öffentliche Inhalte; Pflichtseiten und Glossar brauchen keine Daten |
| **6 (M3)** | `WP-022` → `WP-023` | wie geplant |
| **7 (M4)** | `WP-030` (+ `WP-046` davor), `WP-031`–`WP-035`, `WP-036`–`WP-038`, `WP-039`, `WP-040b` | wie geplant |
| **8** | `WP-050`, `T-05` (nach Fachperson), `WP-043`, `WP-044`, `T-06` | Auffindbarkeit vor dem Bekanntmachen |

Damit ändert sich der kritische Pfad nur am Anfang (drei kleine Pakete, etwa 2 Sitzungen). Die Gesamtschätzung aus [12-launch-plan.md](12-launch-plan.md) steigt um etwa 4 Sitzungen (4 neue Pakete, WP-040 geteilt). Das ist eine Schätzung, nicht gemessen.

---

## 9. Fragen an Tim

Eingetragen in [00-offene-fragen.md](00-offene-fragen.md). **Entschieden am 29.11.2026 (`E-042`): jeweils Option A.**

- **F-37 – Fünf geprüfte Datensätze ohne Verwendung.** `noaa-uscrn-monthly`, `noaa-gml-ghg-global`, `lr04-benthic-stack`, `uah-msu-v6-1-tlt`, `piomas-sea-ice-volume` belegen laut P3 MVP-Behauptungen, P8 hat sie ohne Begründung weggelassen. *Optionen:* A) als Phase-2-Epic nach P9 (keine Änderung am MVP); B) jetzt als Quellenseiten ohne Grafik ergänzen (5 Quellenseiten, Belege erst durch P9); C) bewusst streichen. *Empfehlung:* **A**, weil der MVP-Umfang und die 148 Belege abgenommen sind und P9 die Auswahl ohnehin prüft. Die zwei frei lizenzierten (`noaa-uscrn-monthly`, `noaa-gml-ghg-global`) zuerst.
- **F-38 – Phase 2 ohne vier der 15 häufigsten Behauptungen.** Rang 6 Konsens, 12 Klimamodelle, 14 CO₂ als Pflanzennahrung, 15 Extremwetter (dazu Vulkane, I-03) haben kein Epic. *Optionen:* A) Epic **E2-10** «Top-15 vervollständigen» direkt nach E2-01; B) in E2-07 (Umwelt-Startpaket) einordnen; C) später entscheiden. *Empfehlung:* **A**, weil die Rangfolge aus [02-behauptungen.md](02-behauptungen.md) die Reichweite misst und Klimamodelle mit `hausfather-oldmodels-2020` schon eine geprüfte Quelle hat.

Die übrigen Vorschläge sind redaktionell oder technisch und brauchen keine Entscheidung, nur die Freigabe dieses Prüfberichts.

---

## Anhang A – Prüfskript

Wiederholbar: Code als Datei speichern und im Repo-Wurzelordner mit Python 3 und PyYAML ausführen. Ergebnis am 29.11.2026: 153 Belege (148 Behauptungen, 2 Startseite, 3 DachSwitcher), 0 unauflösbar, 109 Paare Seite × Zitatstelle, 9 Zitatstellen ohne Text-Rücklink, 4 Grafik-Widersprüche (2 bei Behauptungen, 1 fehlender Eintrag, 1 bei der Methodik), 11 Nicht-MVP-`sekundaer_bereiche`, 9 IDs ≠ Slug, 32 Quellen mit Ersatz-Umlauten.

```python
import yaml, re, glob, collections
s = yaml.safe_load(open("research/08-seiten.yaml"))
CITE = re.compile(r'\{cite="([^"]+)"\}')
Z = {(q["id"], z["id"]) for q in s["quellen"] for z in (q.get("zitatstellen") or [])}

def belege(o):
    t = yaml.dump(o, allow_unicode=True, width=10**6)
    return CITE.findall(t)

alle = [c for k, v in s.items() if k not in ("quellen", "linter_bericht", "meta") for c in belege(v)]
print("Belege:", len(alle), "unauflösbar:", [c for c in alle if tuple(c.split("#", 1)) not in Z])
paare = {(b["id"], c) for b in s["behauptungen"] for c in belege(b)}
print("Paare Seite x Zitatstelle (Behauptungen):", len(paare))
print("Zitatstellen ohne Rücklink:", sorted(Z - {tuple(c.split("#", 1)) for c in alle}))

B = {b["id"]: b for b in s["behauptungen"]}
for g in s["grafiken"]:
    for seite in g["seiten"]:
        if seite in B and g["id"] not in B[seite]["grafik_ids"]:
            print("Widerspruch:", g["id"], "→", seite)
for b in s["behauptungen"]:
    for gid in b["grafik_ids"]:
        if b["id"] not in next(x for x in s["grafiken"] if x["id"] == gid)["seiten"]:
            print("fehlt in grafik.seiten:", gid, "←", b["id"])

mvp = {x["id"] for x in s["bereiche"]} | {"methoden-datenarten"}
print("Nicht-MVP sekundaer:", [(b["id"], x) for b in s["behauptungen"] for x in b["sekundaer_bereiche"] if x not in mvp])
print("ID ≠ Slug:", [(b["id"], b["slug"]) for b in s["behauptungen"] if b["id"] != b["slug"]])

# Methodik-Seite (keine Behauptung): Grafik laut 08 Kap. 6.1 nur datenarten-vergleich
print("Methodik in grafik.seiten:", [g["id"] for g in s["grafiken"] if "methoden-datenarten" in g["seiten"]])

# Öffentliche Felder der Quellenseite (08 Kap. 5, Aufbau) auf Ersatz-Umlaute und ß prüfen
ersatz = re.compile(r"(?i)\b\w*(unabhaeng|ueber|fuer|rueck|groess|jaehr|oesterr|erwaerm|flaech|pruef|moeg|laendl|bruecke)\w*|ß")
felder = ["titel", "einfache_erklaerung", "rohdaten_basis", "unabhaengigkeit_hinweis", "lizenz_pflichten", "baseline"]
treffer = [f for f in glob.glob("src/content/quellen/*.yaml")
           if any(ersatz.search(str(yaml.safe_load(open(f)).get(k) or "")) for k in felder)]
print("Quellen mit Ersatz-Umlauten oder ß:", len(treffer))
```
