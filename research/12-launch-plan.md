# 12 – Plan bis «production ready» (Stand 29.11.2026)

**Zweck:** Was fehlt bis zum produktiven Launch, in welcher Reihenfolge, und woran man erkennt, dass es fertig ist. Ergänzt `10-plan.md` und `10-backlog.yaml` (dort stehen die Einzelheiten je Arbeitspaket). Neue Pakete heissen hier `L-xx`.

## 0. Kurzfassung

- **Stand:** Das Fundament (M0) und die UX-Grundlage (Pakete A–F aus `11-ux-review.md`) stehen. Es gibt aber **noch keine Daten und keine Inhaltsseiten**: `pipeline/` ist ein Platzhalter, `data/processed/` ist leer, live ist nur die Platzhalter-Startseite.
- **Was fehlt:** 37 offene Arbeitspakete aus dem Backlog (M1–M4) und 6 neue Pakete für Betrieb, Sicherheit und Barrierefreiheit (`L-01` bis `L-06`, Kap. 3).
- **Reihenfolge:** Daten → Grafiken → erste drei Seiten → Offline/Tests → restliche Inhalte → Recht → Betrieb → Abnahme → Launch → P9 Red Team. Fetcher und Recht laufen parallel.
- **Launch ist erlaubt, wenn** das Launch-Gate in Kap. 2 vollständig grün ist. P9 (Red Team) folgt nach dem Launch (`E-038`).
- **Grössenordnung:** etwa 45–50 Agent-Sitzungen plus 6 kurze Schritte von dir (`T-03` bis `T-06`, Domain, Fachperson). Das ist eine Schätzung aus der Paketzahl, nicht gemessen.

## 1. Stand heute

| Bereich | Stand | Beleg |
| :--- | :--- | :--- |
| Build, CI, Hosting | fertig: Astro 7.4.13, `ci.yml` (pytest, Linter, Lizenz-Guard, astro check, Tests, Build-Report), Cloudflare Workers mit Preview je PR | PR #1–#12 |
| Sicherheits-Header, CSP ohne `unsafe-inline` | fertig | `public/_headers`, WP-004 |
| Inhalte importiert, Schemas, Beleg-Syntax | fertig (19 Behauptungen, 60 Quellen, 16 Grafik-Spezifikationen als Daten) | WP-005–WP-007 |
| UX-Grundlage A–F | A–C gemergt (#13–#15), D–F als PRs | `11-ux-review.md` |
| Daten-Pipeline | **Platzhalter**; `update-data.yml` läuft, holt aber noch nichts | `pipeline/fetch.py` |
| Grafiken, Inhaltsseiten, Quellenseiten | **fehlen** | M1–M4 |
| PWA/Offline, Playwright | **fehlen** | WP-022/023 |
| Impressum, Datenschutz | **fehlen** | WP-041, T-05 |
| Monitoring nach dem Launch | **fehlt** (nur Daten-Heartbeat und Fehler-Issues) | Kap. 3 |

Hinweis: In `10-backlog.yaml` stehen WP-004 bis WP-009 noch auf `offen`, sind aber mit PR #9–#12 erledigt. Das korrigiert `L-01`.

## 2. Launch-Gate: Definition von «production ready»

Alle Punkte müssen erfüllt sein. Der Abnahmelauf `WP-043` prüft sie und hält das Ergebnis in `research/10-abnahme-mvp.md` fest.

| # | Bereich | Kriterium | Wie geprüft |
| :--- | :--- | :--- | :--- |
| G1 | Inhalt | 19/19 Behauptungen, 10/10 Bereiche, 16/16 Grafiken, 60/60 Quellen, 30 Glossarbegriffe live | Zählung im Build (WP-043) |
| G2 | Inhalt | 148/148 Belege lösen auf; Text-Linter 0 Fehler; jede Seite beginnt mit «Was daran stimmt» vor dem Fehlschluss | Build bricht sonst ab; DOM-Test (WP-018) |
| G3 | Daten | Alle MVP-Fetcher laufen; `W-09`-Test grün; 2 Wochen Daten-Workflow ohne offenes `daten-fehler`-Issue | CI, Issues (WP-013, WP-043) |
| G4 | Daten | Prüf-Markierung aktiv: neue Daten erzeugen ein `pruefbedarf`-Issue | Testlauf (WP-046) |
| G5 | Lizenzen | 0 NC-Serien in Grafiken, 0 Fallback-Rohdaten; GLAMOS/BLV-Mails verschickt | Lizenz-Guard, `T-04` |
| G6 | Leistung | Lighthouse mobil auf 5 Seiten: Performance ≥ 90; Startseite ≤ 50 KB ohne Grafik-JS; Grafik-JS ≤ 150 KB; LCP < 1,8 s; CLS 0 | Lighthouse CI (`L-03`), Build-Report |
| G7 | Barrierefreiheit | Lighthouse Accessibility ≥ 95; **axe-core 0 Verstösse** auf allen Seitentypen; Tastatur-Durchgang; reduzierte Bewegung ohne Animation; ohne JS vollständig lesbar | Playwright + axe (`L-02`), WP-023 |
| G8 | Offline/PWA | installierbar, offline lesbar, Update-Banner funktioniert, Druckansicht vollständig | WP-022/023 |
| G9 | Sicherheit | CSP ohne `unsafe-inline`, alle Header aus `_headers` auf der Live-Adresse; 0 Fremd-Hosts; keine Geheimnisse im Repo; Abhängigkeiten ohne bekannte kritische Lücke | Header-Test gegen Live (`L-04`), Build-Report, Dependabot (`L-05`) |
| G10 | Recht | Impressum ohne Platzhalter; Datenschutzerklärung live; `[FACHPERSON]`-Punkte (Postfach nach § 18 MStV / § 5 DDG, ggf. Art. 27 DSGVO) geklärt oder bewusst akzeptiert | `T-05`, Eintrag in `00-entscheidungen.md` |
| G11 | Betrieb | Verfügbarkeits- und Aktualitäts-Check läuft und meldet Fehler als Issue; Rollback-Anleitung getestet | `L-04`, `L-06` |
| G12 | Adresse | Entscheid zur Domain getroffen (Kap. 5); falls eigene Domain: HTTPS, Weiterleitung von `workers.dev`, `site` in `astro.config.mjs` und canonical angepasst | `L-06` |

## 3. Reihenfolge

```
Phase 1 Daten ──► Phase 2 Grafiken ──► Phase 3 Erste Seiten ──► Phase 4 Offline + Tests ──► Phase 5 Restinhalte ──► Phase 7 Abnahme + Launch ──► P9
   └─ Fetcher M4 parallel ab Phase 1 ─┘                     Phase 6 Recht und Betrieb (parallel ab Phase 3) ─┘
```

| Phase | Pakete | Fertig, wenn … | Abhängig von |
| :--- | :--- | :--- | :--- |
| **0** Aufräumen | `L-01` Backlog-Status nachführen (WP-004–009 erledigt, UX-Abnahmekriterien drin) | `10-backlog.yaml` stimmt mit `main` überein | – |
| **1** Daten | WP-010 Pipeline-Rahmen, WP-011 Plausibilität, WP-012 CO₂/Paläo, WP-013 W-09-Test, WP-014 globale Temperatur; parallel WP-024–029 (übrige Fetcher), `T-03` + WP-030 (GCB) | `data/processed/` gefüllt, Manifeste mit SHA-256, W-09 grün | – |
| **2** Grafiken | WP-015 ChartIsland (mit `grafik-bewegung.ts`, SegmentSchalter), WP-016 Leitgrafik, WP-017 Temperatur/Mauna Loa | 6 Presets der Leitgrafik als Screenshot im PR | Phase 1 |
| **3** Erste Seiten | WP-018 Vorlage, WP-019 (Verhalten mit #15 erledigt, Rest: Einbindung + axe), WP-020 Quellenseiten + FreshnessBadge, WP-021 drei Seiten + Startseite | 3 Behauptungsseiten live, alle Belege führen auf Quellenseiten | Phase 2 |
| **4** Offline + Tests | WP-022 PWA, WP-023 Playwright; neu `L-02` axe-core + reduzierte Bewegung in Playwright, `L-03` Lighthouse CI | Playwright und Lighthouse laufen in CI auf jedem PR | Phase 3 |
| **5** Restinhalte | WP-031–034 Grafiken, WP-035 DachSwitcher, WP-036–038 16 Behauptungen, WP-039 Übersichten + Navigation, WP-040 Methodik/Glossar, WP-046 Prüf-Markierung | G1, G2, G4 erfüllt | Phase 3, Fetcher |
| **6** Recht + Betrieb | WP-041 Impressum/Datenschutz, WP-042 Mail-Entwürfe, `T-04`, `T-05`; neu `L-04` Live-Check, `L-05` Dependabot, `L-06` Domain und Rollback | G5, G9–G12 erfüllt | WP-041 braucht WP-018 |
| **7** Abnahme + Launch | WP-043 Abnahmelauf, WP-044 P9-Paket, `T-06` Launch-Freigabe | Launch-Gate Kap. 2 komplett | alles davor |
| **danach** | P9 Red Team, Korrekturen, Phase 2 (`E2-01` ff.) | – | Launch (`E-038`) |

### Neue Pakete

| ID | Titel | Ergebnis | Abnahme | Aufwand |
| :--- | :--- | :--- | :--- | :--- |
| `L-01` | Backlog nachführen | Status WP-004–009 auf erledigt (mit PR-Nummern); WP-019 Teil «Verhalten» als erledigt markiert | `test_research` grün; Status stimmt mit `git log` | S |
| `L-02` | Barrierefreiheit automatisch prüfen | Playwright-Lauf mit axe-core (Paket der axe-Familie für Playwright; Name beim Einbau prüfen) auf je einer Seite pro Seitentyp, zusätzlich mit `reducedMotion: 'reduce'` und ohne JS | 0 axe-Verstösse; berechnete Übergangsdauer 0 bei reduzierter Bewegung; Seiten ohne JS vollständig | M |
| `L-03` | Lighthouse in CI | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) gegen den lokalen Build mit Schwellen aus G6/G7 | PR wird rot, wenn ein Wert unter die Schwelle fällt | S |
| `L-04` | Live-Check | geplanter GitHub-Actions-Lauf (täglich): Startseite und 3 Stichproben antworten mit 200, Header aus `_headers` vorhanden, `data/status.json` nicht älter als 35 Tage; sonst Issue `betrieb` | Testlauf mit absichtlich falscher URL erzeugt ein Issue | S |
| `L-05` | Abhängigkeiten automatisch | `.github/dependabot.yml` für npm, pip und GitHub Actions, monatlich, gruppiert (`B-07`) ([Dependabot-Optionen](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file)) | erster Dependabot-PR läuft durch CI | S |
| `L-06` | Adresse und Rollback | Nach Entscheid Kap. 5: eigene Domain als Custom Domain verbinden (braucht eine aktive Cloudflare-Zone, [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)), `site` und canonical anpassen; Rollback-Anleitung in `setup/` ([Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/): Dashboard › Worker › Deployments › Rollback, oder `wrangler rollback`) | Rollback einmal auf einer Preview geübt; Domain liefert dieselben Header wie `workers.dev` | S |

Kein Tracking, kein externer Monitoring-Dienst: `L-04` läuft in GitHub Actions und meldet über Issues. Das passt zu `E-022` (keine Analytics, kein Cookie-Banner).

## 4. Was du selbst tun musst

| Schritt | Wann | Dauer |
| :--- | :--- | :--- |
| `T-03` GCB-Dateien bei ICOS herunterladen | Phase 1 (jetzt möglich, Ende November) | 10 min |
| `T-04` Mails an GLAMOS und BLV verschicken | sobald WP-042 fertig | 10 min |
| `T-05` Impressum finalisieren, Fachperson zu Postfach/§ 18 MStV fragen | Phase 6 | 15 min + Fachperson |
| Domain-Entscheid (Kap. 5) | vor Phase 7 | 5 min |
| PRs prüfen und mergen | laufend | – |
| `T-06` Launch freigeben | nach WP-043 | – |

## 5. Entscheide, die noch offen sind

1. **Eigene Domain vor dem Launch?** Empfehlung: ja, wenn du eine willst. Links, die nach dem Bekanntmachen geteilt werden, zeigen sonst auf `workers.dev`. Ein späterer Wechsel geht (`E-016`), braucht dann aber eine Weiterleitung. Kosten: Jahresgebühr der Domain; die Zone selbst ist im Free Plan.
2. **Fachperson für das Impressum** (`07-recht.md` Kap. 6): Wer prüft, ob die Postfach-Adresse für Lesende in Deutschland genügt? Ohne Klärung bleibt ein Abmahnrisiko in DE (`10-plan.md` Kap. 8).
3. **Wohin gehen Betriebsmeldungen?** Vorschlag: GitHub-Issues mit Label `betrieb`, Benachrichtigung über deine GitHub-Mail. Keine weiteren Dienste.

## 6. Grösste Risiken bis zum Launch

| Risiko | Gegenmassnahme |
| :--- | :--- |
| Daten-Pipeline ist der längste Teil und hängt von fremden Servern ab | Phase 1 zuerst; Fetcher parallel; Fehler-Issues; alte geprüfte Daten bleiben live |
| W-09: CO₂-Komposit passt nicht zu Mauna Loa | WP-013 als harter Test vor der Leitgrafik |
| Grafik-JS zu gross für schwache Handys | Tree-Shaking, Budget 150 KB im Build-Report, Lighthouse CI (`L-03`) |
| Textzahlen veralten nach dem Launch | WP-046 vor dem Launch, `B-06` im Betrieb |
| Free-Plan-Grenzen | statische Assets sind kostenlos und zählen nicht zum Tageslimit von 100 000 Worker-Anfragen ([Billing and limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), geprüft in `10-plan.md` Kap. 1.3); Build-Report prüft Datei- und Regelgrenzen |
