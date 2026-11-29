---
projekt: antischwurb
rolle: P0 (Projektleiter:in)
dokument: research/00-offene-fragen.md
stand: 2026-11-28
status: F-01–F-36 entschieden (bis E-041); F-37 und F-38 aus der Plan-Prüfung offen (2026-11-29)
---

# Offene Fragen an den Projektinhaber

Alle Fragen `F-01` bis `F-31` (inkl. `F-06b`) sind am `2026-11-28` entschieden und in `research/00-entscheidungen.md` (`E-006` bis `E-038`) protokolliert. Neue Fragen aus `P10` stehen unten.

---

## Bereits entschiedene Fragen (übertragen nach `research/00-entscheidungen.md`)

| Fragen-ID | Thema | Entscheidung (Kurzfassung, 2026-11-28) | Verweis |
| :--- | :--- | :--- | :--- |
| **F-01** | MVP-Zuschnitt & Scope „Lösungen“ | 10 MVP-Bereiche + `methoden-datenarten`; alle 4 Lösungs-Bereiche direkt in **Phase 2**. | `E-006` |
| **F-02** | Ozonloch, Regional DACH & Methodik im MVP | Alle drei im MVP; P2 hat Ozonloch & Alpengletscher/DACH nachgeliefert. | `E-007` |
| **F-03** | Verschwörungsnarrative (`chemtrails`) | Gestrichen (`nicht-aufnehmen`). | `E-008` |
| **F-04** | Betreiberland, DACH-Tiefe & Umwelt-Umfang | Betreiberland **Schweiz (`CH`)**; DACH-Umschaltung im MVP nur für Klima & Gletscher. | `E-009` |
| **F-05** | Datenlizenz-Policy & `data/raw/` | Offene Lizenzen als Standard; bei restriktiven Lizenzen **Fallback** (P7: `62× ja`, `16× fallback`). | `E-010` |
| **F-06** | Hosting-Wahl | Cloudflare festgelegt (konkretisiert in `E-016`). | `E-011` |
| **F-07** | Sprache der Daten-Pipeline | **Python** in GitHub Actions festgelegt. | `E-012` |
| **F-08** | Mapping der P2b-Zusatzbehauptungen | Gebündeltes Mapping von P2b übernommen. | `E-013` |
| **F-09** | `pfas-und-nitrat-panikmache` | Für Phase 3 in zwei getrennte Behauptungen (PFAS vs. Nitrat) aufteilen. | `E-014` |
| **F-10** | Umwelt-Behauptungen mit `stufe: niedrig` | Nachrangig im Phase-3-Bestand behalten. | `E-015` |
| **F-06b** | Cloudflare Workers & Domain-Start | **Cloudflare Workers Static Assets** (`antischwurb.seti100m.workers.dev`); Start ohne eigene Domain, spätere Domain über Cloudflare-Nameserver möglich. | `E-016` |
| **F-16** | Automatisierter Text-Linter (`P5`) | Direkt in `ci.yml` bei jedem PR: Sperrwörter/Pflichtabschnitte = Fehler; Flesch-Amstad/Satzlänge = Warnung. | `E-017` |
| **F-17** | API-Tokens / Secrets in GitHub Actions (`P3`) | MVP **ohne Secrets**; offene Alternativen nutzen (`noaa-ncei-ohc`, `bfs-bafu-thg-fussabdruck-ch`), Phase-2-Nachrüstung möglich. | `E-018` |
| **F-18** | ICOS-Lizenzcookie `gcb-2025-*` (`P3`) | Jährlicher manueller `CC-BY-4.0`-Import im November mit SHA-256 & Zitation. | `E-019` |
| **F-19** | Rohdateien `> 10 MB` (`W-10`, `P3`) | CI-Filterung bis `1,74 GB`; Ausnahme für `nasa-gistemp-v4-ensemble` (`12,46 GB` > `~14 GB` Runner-Disk) über `E-031` geklärt. | `E-020` |
| **F-23** | Eigene Projektlizenzen (`P7`) | **`MIT`** (Code) + **`CC-BY-4.0`** (eigene Texte/Grafiken), mit expliziter Ausnahmeliste für Grafiken aus fremden `NC`-Daten in `CONTENT-LICENSE.md`. | `E-021` |
| **F-24** | Cloudflare Customer DPA & Analytics (`P7`) | Erfüllt bestätigt: DPA ist automatisch Bestandteil des Main Agreements (deckt Swiss FADP/DPF ab) & Web Analytics deaktiviert. | `E-022` |
| **F-11** | 800k-Einstiegsgrafik im MVP (`P4`) | **Option A:** CO₂-Leitkurve (800k inkl. Law Dome) + 2 gekoppelte Temperatur-Ansichten (2k global + 800k Antarktis eigene Achse mit 2×-Hinweis). | `E-023` |
| **F-12** | Holozän-Temperatur-Conundrum (`P4`) | Im MVP (`S2`) kompakt im Unsicherheitsband; Detailvergleich (`Kaufman` vs. `Osman`) in Phase 2. | `E-024` |
| **F-13** | Rechtschreib-Konvention (`P5`) | **Option A:** Schweizer Rechtschreibung (`ss` statt `ß`, Guillemets `«…»`). | `E-025` |
| **F-14** | Ansprache in Texten & UI (`P5`) | Konsequent **neutral / unpersönlich** (kein «Sie», kein «du»). | `E-026` |
| **F-15** | Geschlechtsneutrale Sprache (`P5`, `W-08`) | Neutrale Formen ohne Sonderzeichen («Forschende», «Lesende»); **`:innen`, `*innen`, `_innen` als harter Fehler im Linter**. | `E-027` |
| **F-20** | Schweizer Behörden-Statistiken ohne Bulk-CSV (`P3`) | Für Phase 2 als dokumentierte, quellenverlinkte Projekt-CSVs pflegen und jährlich prüfen. | `E-028` |
| **F-21** | Impressums-Angaben (`P7`) | Keine private Wohnadresse; manuelle Finalisierung am Ende; vorläufiger Platzhalter **`Güterstrasse 10, 8952 Schlieren, Postfach 382`**. | `E-029` |
| **F-22** | Lizenz-Rückfragen an GLAMOS & BLV (`P7`) | Zwei kurze Klärungs-Mails vor MVP-Launch einplanen (bis Klärung bleiben beide im `Fallback`). | `E-030` |
| **F-25** | MVP-Ausnahme `nasa-gistemp-v4-ensemble` (`P6`) | **Option (b) bestätigt:** laufendes 95-%-CI direkt aus `hadcrut-5-2-0-0` (ohne 12,46-GB-Download/Vorfilterung). | `E-031` |
| **F-26** | Gletscher-Hauptgrafik (`P8`) | **Option A:** `wgms-fog-2026` (`CC BY 4.0`) jetzt nutzen; GLAMOS-Textzahlen als Zitat. | `E-033` |
| **F-27** | Pro-Kopf-Ansicht «Nur 2 %» (`P8`) | **Option A:** Im MVP weglassen, Phase 2. | `E-034` |
| **F-28** | Ablauf nach `E-032` | **Option A:** `P10` vorziehen, dann MVP bauen, dann `P9`. | `E-035` |
| **F-29** | `research/` ins Repo (`P10`) | **Option A:** ganzer Ordner ins öffentliche Repo. | `E-036` |
| **F-30** | GCB-Ausgabe (`P10`) | **Option A:** neueste verfügbare Ausgabe. | `E-037` |
| **F-31** | Launch vor/nach `P9` (`P10`) | **Option B:** vor `P9` bekannt machen. | `E-038` |

---

## Neue Fragen aus `P10`

Keine offen. `F-29`–`F-31` am `2026-11-28` entschieden (`E-036`–`E-038`); dazu neue Vorgabe `E-039` (Prüf-Markierung bei neuen Daten).

---

## Fragen aus dem UX-Review (`11-ux-review.md`, 2026-11-29)

Beide am `2026-11-29` entschieden (`E-040`): F-32 = 400 ms, F-33 = nur Paket A.

| ID | Frage | Vorschlag | Bezug |
| :--- | :--- | :--- | :--- |
| **F-32** | Hover-Verzögerung des Quellen-Hinweises: 900 ms beibehalten oder auf 400 ms senken (mit sofortigem Feedback am Link und 300–500 ms Schliess-Toleranz)? | **400 ms** ([NN/g](https://www.nngroup.com/articles/timing-exposing-content): 0,3–0,5 s) | `E-005`, WP-019 |
| **F-33** | Welche Pakete A–F aus `11-ux-review.md` umsetzen? | A und B sofort als PR; C–F als Abnahmekriterien in die Arbeitspakete | WP-015 ff. |

## Fragen aus dem Launch-Plan (`12-launch-plan.md`, 2026-11-29)

Alle drei am `2026-11-29` entschieden (`E-041`): keine eigene Domain, Meldungen als GitHub-Issues, Fachperson organisiert der Projektinhaber privat.

| ID | Frage | Vorschlag | Bezug |
| :--- | :--- | :--- | :--- |
| **F-34** | Eigene Domain vor dem Launch verbinden? | Ja, falls gewünscht, dann vor dem Bekanntmachen (geteilte Links bleiben gültig) | `E-016`, `L-06` |
| **F-35** | Wohin gehen Betriebsmeldungen (Ausfall, veraltete Daten)? | GitHub-Issues mit Label `betrieb`, keine weiteren Dienste | `E-022`, `L-04` |
| **F-36** | Wer prüft als Fachperson Impressum (Postfach, § 18 MStV / § 5 DDG) und ggf. Art. 27 DSGVO? | vor `T-05` klären | `E-029`, `07-recht.md` Kap. 6 |

## Fragen aus der Plan-Prüfung (`13-plan-pruefung.md`, 2026-11-29)

Beide offen. Sie ändern den MVP nicht, nur die Planung danach.

| ID | Frage | Vorschlag | Bezug |
| :--- | :--- | :--- | :--- |
| **F-37** | Fünf geprüfte P3-Datensätze zu MVP-Behauptungen sind in P8 ohne Begründung weggefallen (`noaa-uscrn-monthly`, `noaa-gml-ghg-global`, `lr04-benthic-stack`, `uah-msu-v6-1-tlt`, `piomas-sea-ice-volume`). A) Phase-2-Epic nach P9, B) jetzt als Quellenseiten ohne Grafik, C) streichen? | **A**, zuerst die zwei frei lizenzierten (`noaa-uscrn-monthly`, `noaa-gml-ghg-global`) | `13-plan-pruefung.md` Kap. 4.2, `03-datenquellen.yaml` |
| **F-38** | Vier der 15 häufigsten Behauptungen (Rang 6 Konsens, 12 Klimamodelle, 14 CO₂ als Pflanzennahrung, 15 Extremwetter) und `vulkane-mehr-co2` haben kein Phase-2-Epic. A) neues Epic E2-10 direkt nach E2-01, B) in E2-07, C) später? | **A** | `13-plan-pruefung.md` Kap. 4.2 und 9, `02-behauptungen.md` |
